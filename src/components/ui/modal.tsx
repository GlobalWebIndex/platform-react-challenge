import { ReactNode, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { IconButton } from './icon-button';
import { X } from 'lucide-react';

type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  size?: ModalSize;
  title?: string;
}

const sizeClasses: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-2xl',
  lg: 'max-w-4xl',
  xl: 'max-w-6xl',
};

export const Modal = ({
  isOpen,
  onClose,
  children,
  size = 'md',
  title,
}: ModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const portalRoot = document.getElementById('portal-root') || document.body;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const focusable = modalRef.current?.querySelector(
        'button, [href], input',
      );
      (focusable as HTMLElement)?.focus();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
    >
      <div
        ref={modalRef}
        className={`w-full rounded-lg bg-white shadow-xl ${sizeClasses[size]} max-h-[90vh] overflow-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white p-4">
          <h2 className="text-xl font-semibold">{title}</h2>
          <IconButton icon={<X size={24} />} onClick={onClose} />
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>,
    portalRoot,
  );
};
