import { useEffect } from 'react';

export default function Modal({ image, onClose }) {
  useEffect(() => {
    const closeByEsc = e => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeByEsc);
    return () => window.removeEventListener('keydown', closeByEsc);
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal">
        <img src={image} alt="" />
      </div>
    </div>
  );
}
