import React from 'react';

const Textarea = ({
    label,
    helperText,
    error = false,
    id,
    className = '',
    wrapperClassName = '',
    ...props
}) => {
    const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className={`input-wrapper ${wrapperClassName}`}>
            {label && <label htmlFor={textareaId} className="input-label">{label}</label>}
            <textarea
                id={textareaId}
                className={`textarea-field ${error ? 'input-field--error' : ''} ${className}`}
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

export default Textarea;
