import React, { JSX } from "react";
import styles from "./index.module.scss";
import { useEscapeClose } from "../../hooks/useEscapeClose";

interface MyModalProps {
  closeModal: () => void;
  children: React.ReactNode;
}
const MyModal = ({ closeModal, children }: MyModalProps): JSX.Element => {
  const handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    event.preventDefault();
    closeModal();
    console.log("clicked");
  };

  useEscapeClose(closeModal);

  return (
    <div className={styles.modalOverlay} onClick={handleClick}>
      <div
        className={styles.modalContainer}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <img
          src="/close-rounded.svg"
          alt="Close"
          aria-label="Close"
          role="button"
          className={styles.closeIcon}
          onClick={closeModal}
          loading="lazy"
        />
        {children}
      </div>
    </div>
  );
};

export default MyModal;
