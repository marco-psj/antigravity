import React from 'react';

const Input = ({
    label,
    helperText,
    error = false,
    type = 'text',
    id,
    className = '',
    wrapperClassName = '',
    ...props
}) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className={`input-wrapper ${wrapperClassName}`}>
            {label && <label htmlFor={inputId} className="input-label">{label}</label>}
            <input
                id={inputId}
                type={type}
                className={`input-field ${error ? 'input-field--error' : ''} ${className}`}
                aria-invalid={error}
                {...props}
            />
            {helperText && (
                <span className={`input-helper ${error ? 'input-helper--error' : ''}`}>
                    {helperText}
                </span>
            )}
        </div>
    );
};

export default Input;
