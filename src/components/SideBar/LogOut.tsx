import { LogOut as LogOutIcon } from "lucide-react";
import useModalStore from "@/store/modal/modal.store";

const LogOut = ({ disabled }: { disabled: boolean }) => {
  const setModal = useModalStore((s) => s.setModal);

  return (
    <button
      type="button"
      title="Log out"
      aria-label="Log out"
      className="rounded-md p-1.5 text-muted-foreground transition hover:bg-destructive/15 hover:text-red-400 disabled:pointer-events-none disabled:opacity-40"
      onClick={() => setModal("logout")}
      disabled={disabled}
      data-testid="open-logout-modal"
    >
      <LogOutIcon className="h-4 w-4" />
    </button>
  );
};

export default LogOut;
