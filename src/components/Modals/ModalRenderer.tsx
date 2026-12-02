import useModalStore from "@/store/modal/modal.store";
import DeleteTaskModal from "./TaskModals/DeleteTaskModal";
import CreateTaskModal from "./TaskModals/CreateTaskModal";
import UpdateTaskModal from "./TaskModals/UpdateTaskModal";
import LogOutModal from "./LogOutModal";
import DeleteProjectModal from "./ProjectModals/DeleteProjectModal";
import CreateProjectModal from "./ProjectModals/CreateProjectModal";
import UpdateProjectModal from "./ProjectModals/UpdateProjectModal";
import { Lookup } from "./type";
import AddStatusModal from "./StatusModals.tsx/AddStatusModal";
import RemoveStatusModal from "./StatusModals.tsx/RemoveStatusModal";

export const modalLookup: Lookup = {
  none: null,
  delete_project: <DeleteProjectModal />,
  create_project: <CreateProjectModal />,
  update_project: <UpdateProjectModal />,
  delete_task: <DeleteTaskModal />,
  create_task: <CreateTaskModal />,
  update_task: <UpdateTaskModal />,
  logout: <LogOutModal />,
  add_status: <AddStatusModal />,
  remove_status: <RemoveStatusModal />,
};

const ModalRenderer = () => {
  const { modal } = useModalStore();

  // Each modal renders its own Radix dialog (portal, overlay, focus trap).
  return modalLookup[modal];
};

export default ModalRenderer;
