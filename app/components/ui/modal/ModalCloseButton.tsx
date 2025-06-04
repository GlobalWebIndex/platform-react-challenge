import { XMarkIconOutline } from "../icons";

export interface ModalCloseButtonProps {
  modalHasTitle?: boolean;
  onClick?: () => void;
  theme?: "light" | "dark";
}

export const ModalCloseButton = ({
  modalHasTitle,
  onClick,
  theme,
}: ModalCloseButtonProps) => (
  <button
    title="Close"
    onClick={onClick}
    className={`z-1 absolute p-2 rounded-sm ${
      modalHasTitle ? "top-5 right-4" : "top-1 right-1"
    } ${
      "light" === theme
        ? "bg-black/48 hover:bg-black/68"
        : "bg-black/3 hover:bg-black/8"
    }`}
  >
    <XMarkIconOutline
      className={`size-4 ${"light" === theme ? "text-white" : "text-black"}`}
    />
  </button>
);
