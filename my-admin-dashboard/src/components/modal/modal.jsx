import React from 'react';
import './Modal.css';

const Modal = ({ isOpen, title, children, onClose, onConfirm }) => {
  if (!isOpen) return null; 

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h2>{title}</h2>
        </div>
        <div className="modal-body">
          {children}
        </div>
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Отмена</button>
          <button className="btn-confirm" onClick={onConfirm}>Подтвердить</button>
        </div>
      </div>
    </div>
  );
};

export default Modal;