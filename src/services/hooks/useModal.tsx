import { useState } from 'react';

const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalData, setModaldata] = useState({});

  const manageModal = (data: boolean) => setIsOpen(data);

  return {
    isOpen,
    modalData,
    manageModal,
    setModaldata,
  };
};

export default useModal;
