import { renderHook, act } from '@testing-library/react';
import useModal from '@hooks/useModal';

describe('useModal Hook', () => {
  it('should initialize with isOpen as false and modalData as an empty object', () => {
    const { result } = renderHook(() => useModal());

    expect(result.current.isOpen).toBe(false);
    expect(result.current.modalData).toEqual({});
  });

  it('should update isOpen state when manageModal is called', () => {
    const { result } = renderHook(() => useModal());

    act(() => {
      result.current.manageModal(true);
    });

    expect(result.current.isOpen).toBe(true);
  });

  it('should update modalData state when setModaldata is called', () => {
    const { result } = renderHook(() => useModal());
    const newData = { name: 'Test Modal' };

    act(() => {
      result.current.setModaldata(newData);
    });

    expect(result.current.modalData).toEqual(newData);
  });
});
