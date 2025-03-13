import React, { JSX } from "react";
import styles from "./index.module.scss";
import { useEscapeClose } from "../../hooks/useEscapeClose";

interface MyModalProps {
  closeModal: () => void;
  children: React.ReactNode;
}
const MyModal = ({ closeModal, children }: MyModalProps): JSX.Element => {
  const handleClick = (event: React.MouseEvent<HTMLDialogElement>): void => {
    event.preventDefault();
    closeModal();
  };

  useEscapeClose(closeModal);

  return (
    <dialog className={styles.modalOverlay} open onClick={handleClick}>
      <div
        className={styles.modalContainer}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button
          className="noStylesButton"
          onClick={closeModal}
          aria-label="Close"
        >
          <img
            src="/close-rounded.svg"
            alt="Close"
            className={styles.closeIcon}
            loading="lazy"
          />
        </button>
        {children}
      </div>
    </dialog>
  );
};

export default MyModal;
