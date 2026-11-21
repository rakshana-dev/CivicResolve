import React from 'react';
import './FormField.css';

/**
 * Reusable FormField Component
 * Supports input, textarea, and select elements with label, error display, and accessibility tags.
 */
function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  error,
  helpText,
  rows = 4,
  options = [],
  disabled = false
}) {
  const errorId = `${id}-error`;
  const helpId = `${id}-help`;

  return (
    <div className="form-field">
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
          {required && <span className="form-required-asterisk" aria-hidden="true">*</span>}
        </label>
      )}

      {type === 'textarea' ? (
        <textarea
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={rows}
          disabled={disabled}
          className={`form-textarea ${error ? 'has-error' : ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : helpText ? helpId : undefined}
        />
      ) : type === 'select' ? (
        <select
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`form-select ${error ? 'has-error' : ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : helpText ? helpId : undefined}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`form-input ${error ? 'has-error' : ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : helpText ? helpId : undefined}
        />
      )}

      {error ? (
        <div id={errorId} className="form-error-msg" role="alert">
          <span>⚠️</span> {error}
        </div>
      ) : helpText ? (
        <div id={helpId} className="form-help-text">
          {helpText}
        </div>
      ) : null}
    </div>
  );
}

export default FormField;
