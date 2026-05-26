const Drawer = ({ title, open, onClose, children, size = "normal" }) => {
  if (!open) {
    return null;
  }

  return (
    <div className="drawer-overlay" onMouseDown={onClose}>
      <aside className={`drawer drawer-${size}`} onMouseDown={(event) => event.stopPropagation()}>
        <div className="drawer-header">
          <button className="close-button" type="button" onClick={onClose} aria-label="Đóng">
            ×
          </button>
          <h2>{title}</h2>
        </div>
        {children}
      </aside>
    </div>
  );
};

export default Drawer;
