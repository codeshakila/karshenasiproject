import React from 'react';

const Button = ({ 
  children, 
  onClick, 
  type = 'button', 
  disabled = false, 
  loading = false,
  variant = 'primary',
  fullWidth = true 
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`btn btn-${variant}`}
      style={{ width: fullWidth ? '100%' : 'auto' }}
    >
      {loading ? (
        <>
          در حال پردازش...
          <span className="loading-spinner"></span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
