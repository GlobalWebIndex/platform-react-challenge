import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

interface UseModalProps {
  url: string;
}

interface UseModalReturn {
  selectedCatImageId: string | null;
  closeModal: () => void;
  openModal: (catImageId: string) => void;
}
export function useModal({ url }: UseModalProps): UseModalReturn {
  const { id } = useParams();

  const navigate = useNavigate();

  const [selectedCatImageId, setSelectedCatImageId] = useState<string | null>(
    null
  );

  function closeModal(): void {
    setSelectedCatImageId(null);
    document.body.classList.remove("noScroll");
    navigate(url);
  }

  function openModal(catImageId: string): void {
    setSelectedCatImageId(catImageId);
    document.body.classList.add("noScroll");
    navigate(`${url}/${catImageId}`);
  }

  useEffect(() => {
    if (!id) return;
    setSelectedCatImageId(id);
  }, [id]);

  return { selectedCatImageId, closeModal, openModal };
}
