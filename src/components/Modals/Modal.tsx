import * as Dialog from "@radix-ui/react-dialog";
import { FormEventHandler, ReactNode, createContext, useContext, useEffect, useRef } from "react";
import { AlertTriangle, LoaderCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRequestClose } from "@/hooks/useModalGuards";

type ModalSize = "sm" | "md" | "lg";

const sizeClass: Record<ModalSize, string> = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
};

interface ModalProps {
  title: ReactNode;
  description?: ReactNode;
  /** Optional icon shown next to the title (used by confirmation dialogs). */
  icon?: ReactNode;
  size?: ModalSize;
  children?: ReactNode;
  footer: ReactNode;
  /** When given, the body and footer are wrapped in a <form>. */
  onSubmit?: FormEventHandler<HTMLFormElement>;
  /**
   * Returns true when the user has unsaved changes. Closing (outside click,
   * Escape, X or Cancel) then asks for confirmation instead of discarding.
   */
  isDirty?: () => boolean;
  /** While true (e.g. saving), the modal can't be closed. */
  busy?: boolean;
  testId?: string;
}

const ModalContext = createContext<{ requestClose: () => void; busy?: boolean }>({ requestClose: () => {} });

/** Cancel button that goes through the same unsaved-changes check as the X button. */
export const ModalCancelButton = ({ label = "Cancel" }: { label?: string }) => {
  const { requestClose, busy } = useContext(ModalContext);
  return (
    <Button type="button" variant="secondary" onClick={requestClose} disabled={busy} data-testid="modal-cancel">
      {label}
    </Button>
  );
};

interface ModalPrimaryButtonProps {
  label: string;
  loading?: boolean;
  testId?: string;
  destructive?: boolean;
  /** Without onClick the button submits the surrounding form. */
  onClick?: () => void;
  disabled?: boolean;
}

export const ModalPrimaryButton = ({
  label,
  loading,
  testId,
  destructive,
  onClick,
  disabled,
}: ModalPrimaryButtonProps) => (
  <Button
    type={onClick ? "button" : "submit"}
    variant={destructive ? "destructive" : "default"}
    onClick={onClick}
    disabled={loading || disabled}
    data-testid={testId}
    className="min-w-24"
  >
    {loading && <LoaderCircle className="animate-spin" />}
    {label}
  </Button>
);

/** Round icon badge shown next to a confirmation dialog's title. */
export const ModalIcon = ({
  children,
  tone = "destructive",
}: {
  children: ReactNode;
  tone?: "destructive" | "default";
}) => (
  <div
    className={cn(
      "flex h-10 w-10 shrink-0 items-center justify-center rounded-full [&_svg]:h-5 [&_svg]:w-5",
      tone === "destructive" ? "bg-destructive/15 text-red-400" : "bg-primary/15 text-primary",
    )}
  >
    {children}
  </div>
);

const overlayClass =
  "fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0";

const contentClass =
  "fixed left-1/2 top-1/2 z-50 flex w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-xl border border-border bg-card text-card-foreground shadow-2xl shadow-black/40 focus:outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-top-2 max-h-[calc(100dvh-2rem)]";

const Modal = ({
  title,
  description,
  icon,
  size = "md",
  children,
  footer,
  onSubmit,
  isDirty,
  busy,
  testId,
}: ModalProps) => {
  const { requestClose, confirmingDiscard, setConfirmingDiscard, discard, lastFocused } = useRequestClose(
    isDirty,
    busy,
  );
  const contentRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const keepEditing = () => {
    setConfirmingDiscard(false);
    // Return focus to where the user was (there is no trigger element to go back to).
    requestAnimationFrame(() => {
      const target = lastFocused.current?.isConnected ? lastFocused.current : contentRef.current;
      target?.focus();
    });
  };

  // Make the form underneath the confirmation unreachable by keyboard / screen readers.
  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    if (confirmingDiscard) el.setAttribute("inert", "");
    else el.removeAttribute("inert");
  }, [confirmingDiscard]);

  const body = (
    <>
      {children && <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>}
      <div className="flex flex-col-reverse gap-2 border-t border-border bg-muted/30 px-6 py-4 sm:flex-row sm:justify-end rounded-b-xl">
        {footer}
      </div>
    </>
  );

  return (
    <ModalContext.Provider value={{ requestClose, busy }}>
      <Dialog.Root open onOpenChange={(open) => !open && requestClose()}>
        <Dialog.Portal>
          <Dialog.Overlay className={overlayClass} />
          <Dialog.Content
            ref={contentRef}
            className={cn(contentClass, sizeClass[size])}
            // While the discard confirmation is shown, Escape/outside clicks only dismiss it.
            onEscapeKeyDown={(e) => {
              if (confirmingDiscard) {
                e.preventDefault();
                keepEditing();
              }
            }}
            onInteractOutside={(e) => {
              if (confirmingDiscard) e.preventDefault();
            }}
            data-testid={onSubmit ? undefined : testId}
            {...(!description ? { "aria-describedby": undefined } : {})}
          >
            <div ref={bodyRef} className="flex min-h-0 flex-1 flex-col">
              <div className="flex items-start gap-4 border-b border-border px-6 py-4">
                {icon}
                <div className="min-w-0 flex-1">
                  <Dialog.Title className="text-lg font-semibold leading-7 tracking-tight break-words">
                    {title}
                  </Dialog.Title>
                  {description && (
                    <Dialog.Description className="mt-0.5 text-base text-muted-foreground break-words">
                      {description}
                    </Dialog.Description>
                  )}
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="-mr-2 h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground"
                  onClick={requestClose}
                  disabled={busy}
                  aria-label="Close"
                  data-testid="modal-close"
                >
                  <X />
                </Button>
              </div>

              {onSubmit ? (
                <form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col" data-testid={testId} noValidate>
                  {body}
                </form>
              ) : (
                body
              )}
            </div>

            {confirmingDiscard && <DiscardChangesPanel onKeepEditing={keepEditing} onDiscard={discard} />}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </ModalContext.Provider>
  );
};

/** Confirmation shown on top of a modal's content when closing with unsaved changes. */
const DiscardChangesPanel = ({ onKeepEditing, onDiscard }: { onKeepEditing: () => void; onDiscard: () => void }) => (
  <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-black/50 p-4 backdrop-blur-[1px] animate-in fade-in-0">
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="discard-changes-title"
      aria-describedby="discard-changes-description"
      className="w-full max-w-sm rounded-xl border border-border bg-card p-6 shadow-2xl shadow-black/50 animate-in zoom-in-95"
      data-testid="discard-changes-dialog"
    >
      <div className="flex gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <div>
          <h2 id="discard-changes-title" className="text-lg font-semibold">
            Discard unsaved changes?
          </h2>
          <p id="discard-changes-description" className="mt-1 text-base text-muted-foreground">
            Your changes will be lost if you close this window.
          </p>
        </div>
      </div>
      <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onKeepEditing} autoFocus data-testid="discard-changes-cancel">
          Keep editing
        </Button>
        <Button variant="destructive" onClick={onDiscard} data-testid="discard-changes-confirm">
          Discard changes
        </Button>
      </div>
    </div>
  </div>
);

export default Modal;
