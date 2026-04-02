import React from 'react';
import { useField } from 'formik';
import styles from './FormField.module.css';

const VALIDATORS = {
  email: (value) => {
    if (!value) return 'This field is required';
    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
      return 'Please enter a valid email address';
    }
    return undefined;
  },
  phone: (value) => {
    if (!value) return 'This field is required';
    if (!/^[+]?[\d\s\-().]{7,20}$/.test(value)) {
      return 'Please enter a valid phone number';
    }
    return undefined;
  },
  required: (value) => {
    if (!value || !value.trim()) return 'This field is required';
    return undefined;
  },
};

const FormField = ({
  name,
  value,
  placeholder,
  validator,
  errorMessage,
  label,
  type = 'text',
  submitAttempted,
}) => {
  const validateFn = React.useCallback(
    (val) => {
      if (validator && VALIDATORS[validator]) {
        const defaultError = VALIDATORS[validator](val);
        if (defaultError && errorMessage) return errorMessage;
        return defaultError;
      }
      // Default: required
      if (!val || (typeof val === 'string' && !val.trim())) {
        return errorMessage || 'This field is required';
      }
      return undefined;
    },
    [validator, errorMessage]
  );

  const [field, meta, helpers] = useField({ name, validate: validateFn });

  // Show error only after submit attempted; then live-update as user corrects
  const showError = submitAttempted && meta.error;

  return (
    <div className={styles.fieldWrapper}>
      {label && (
        <label className={styles.label} htmlFor={name}>
          {label}
        </label>
      )}
      <div className={`${styles.inputWrapper} ${showError ? styles.hasError : ''}`}>
        {type === 'textarea' ? (
          <textarea
            {...field}
            id={name}
            placeholder={placeholder}
            className={styles.input}
            rows={3}
          />
        ) : (
          <input
            {...field}
            id={name}
            type={type}
            placeholder={placeholder}
            className={styles.input}
            autoComplete="off"
          />
        )}
        <span className={styles.focusBar} />
      </div>
      <div className={`${styles.errorMsg} ${showError ? styles.errorVisible : ''}`}>
        {showError ? meta.error : '\u00A0'}
      </div>
    </div>
  );
};

export default FormField;
