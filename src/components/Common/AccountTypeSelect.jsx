import React, { useEffect, useRef, useState } from "react";
import "./AccountTypeSelect.css";

const ACCOUNT_TYPES = [
  { value: "serviceuser", label: "کاربر" },
  { value: "serviceprovider", label: "ارائه‌دهنده خدمات" },
];

const AccountTypeSelect = ({ id, name, value, onChange, disabled }) => {
  const wrapperRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = ACCOUNT_TYPES.find((option) => option.value === value) || ACCOUNT_TYPES[0];
  const menuId = `${id}-menu`;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleOutsideClick = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const handleSelect = (nextValue) => {
    onChange({ target: { name, value: nextValue } });
    setIsOpen(false);
  };

  return (
    <div className="account-type-select" ref={wrapperRef}>
      <button
        id={id}
        type="button"
        className={`account-type-trigger ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen((current) => !current)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={menuId}
      >
        <span className="account-type-trigger-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="8" r="3.2" strokeWidth="1.8" />
            <path d="M5 20c.8-3.2 3.2-5 7-5s6.2 1.8 7 5" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
        <span className="account-type-trigger-label">{selectedOption.label}</span>
        <svg className="account-type-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <path d="m6 9 6 6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && (
        <div id={menuId} className="account-type-menu" role="listbox" aria-labelledby={id}>
          <div className="account-type-menu-heading">نوع حساب خود را انتخاب کنید</div>
          {ACCOUNT_TYPES.map((option) => {
            const isSelected = option.value === selectedOption.value;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`account-type-option ${isSelected ? "selected" : ""}`}
                onClick={() => handleSelect(option.value)}
              >
                <span className="account-type-option-icon" aria-hidden="true">
                  {isSelected ? "✓" : "•"}
                </span>
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AccountTypeSelect;
