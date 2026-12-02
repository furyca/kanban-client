import { useCallback, useEffect, useRef, useState } from "react";
import { FieldValues, UseFormReturn } from "react-hook-form";
import useModalStore from "@/store/modal/modal.store";

/**
 * Snapshot of the form values right after mount; `isDirty()` compares the
 * current values against it. This works for inputs with defaultValue props,
 * field arrays and setValue() changes alike.
 */
export const useFormDirtyCheck = <T extends FieldValues>(methods: UseFormReturn<T>) => {
  const snapshot = useRef<string | null>(null);

  useEffect(() => {
    snapshot.current = JSON.stringify(methods.getValues());
  }, [methods]);

  return useCallback(
    () => snapshot.current !== null && JSON.stringify(methods.getValues()) !== snapshot.current,
    [methods],
  );
};

/** Closes the modal unless there are unsaved changes, in which case it asks first. */
export const useRequestClose = (isDirty?: () => boolean, busy?: boolean) => {
  const clearContext = useModalStore((s) => s.clearContext);
  const [confirmingDiscard, setConfirmingDiscard] = useState(false);
  // Element that had focus before the confirmation opened, restored on "Keep editing".
  const lastFocused = useRef<HTMLElement | null>(null);

  const requestClose = useCallback(() => {
    if (busy) return;
    if (isDirty?.()) {
      const active = document.activeElement;
      lastFocused.current = active instanceof HTMLElement && active !== document.body ? active : null;
      setConfirmingDiscard(true);
      return;
    }
    clearContext();
  }, [busy, isDirty, clearContext]);

  return { requestClose, confirmingDiscard, setConfirmingDiscard, discard: clearContext, lastFocused };
};
