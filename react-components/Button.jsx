function Button({ children, variant = 'primary', size = 'medium', onClick, disabled = false, type = 'button' }) {
  return (
    <button
      type={type}
      className={`react-btn btn-${variant} btn-${size}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
