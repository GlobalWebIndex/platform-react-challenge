import { useCallback, useEffect, useState } from "react";
import { ModalHeader } from "./ModalHeader";
import { ModalCloseButton } from "./ModalCloseButton";

interface ModalProps {
  children: React.ReactNode;
  closeButtonTheme?: "light" | "dark";
  onClose?: () => void;
  size?: "sm" | "lg";
  title?: string;
}

export function Modal({
  children,
  closeButtonTheme,
  onClose,
  size,
  title,
}: ModalProps) {
  const [isHidden, setIsHidden] = useState(false);

  const onModalClose = useCallback(() => {
    setIsHidden(true);

    if (onClose) {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    document.body.classList.add("overflow-hidden");

    const keyupListener = (ev: KeyboardEvent) =>
      "Escape" === ev.code && onModalClose();

    document.addEventListener("keyup", keyupListener);

    return () => {
      document.removeEventListener("keyup", keyupListener);
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  return (
    <>
      {!isHidden && (
        <div
          className="z-2 fixed inset-0 p-6 bg-black/70 overflow-auto"
          onClick={(ev) => {
            if (ev.target === ev.currentTarget) {
              onModalClose();
            }
          }}
        >
          <div className="flex min-h-full justify-center items-center pointer-events-none">
            <div
              className={`relative rounded-md bg-white shadow-lg overflow-hidden pointer-events-auto ${
                "lg" === size ? "w-232" : "w-160"
              }`}
            >
              {undefined !== title && <ModalHeader title={title} />}
              <ModalCloseButton
                theme={closeButtonTheme}
                modalHasTitle={undefined !== title}
                onClick={onModalClose}
              />
              {children}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
