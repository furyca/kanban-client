import { LogOut } from "lucide-react";
import { googleLogout } from "@react-oauth/google";
import useAuthStore from "@/store/auth/auth.store";
import useModalStore from "@/store/modal/modal.store";
import Modal, { ModalCancelButton, ModalIcon, ModalPrimaryButton } from "./Modal";

const LogOutModal = () => {
  const logout = useAuthStore((s) => s.logout);
  const loading = useAuthStore((s) => s.loadingAuth);
  const clearContext = useModalStore((s) => s.clearContext);

  const handleLogout = async () => {
    googleLogout();
    await logout();
    clearContext();
  };

  return (
    <Modal
      title="Log out?"
      description="You'll need to sign in again to access your projects."
      icon={
        <ModalIcon>
          <LogOut />
        </ModalIcon>
      }
      size="sm"
      busy={loading}
      testId="logout-modal"
      footer={
        <>
          <ModalCancelButton />
          <ModalPrimaryButton label="Log out" destructive loading={loading} onClick={handleLogout} testId="logout-confirm" />
        </>
      }
    />
  );
};

export default LogOutModal;
