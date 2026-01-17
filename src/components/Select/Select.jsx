import React from 'react';

const Select = ({
    label,
    helperText,
    error = false,
    id,
    className = '',
    wrapperClassName = '',
    children,
    ...props
}) => {
    const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className={`input-wrapper ${wrapperClassName}`}>
            {label && <label htmlFor={selectId} className="input-label">{label}</label>}
            <div className="select-wrapper">
                <select
                    id={selectId}
                    className={`select-field ${error ? 'input-field--error' : ''} ${className}`}
                    aria-invalid={error}
                    {...props}
                >
                    {children}
                </select>
            </div>
            {helperText && (
                <span className={`input-helper ${error ? 'input-helper--error' : ''}`}>
                    {helperText}
                </span>
            )}
        </div>
    );
};

export default Select;
