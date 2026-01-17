import React from 'react';

const Badge = ({
    children,
    variant = 'neutral', // neutral, primary, outline
    onDismiss,
    className = '',
    ...props
}) => {
    const variantClass = `badge--${variant}`;

    return (
        <span className={`badge ${variantClass} ${className}`} {...props}>
            {children}
            {onDismiss && (
                <button
                    onClick={onDismiss}
                    style={{
                        background: 'none',
                        border: 'none',
                        marginLeft: '4px',
                        cursor: 'pointer',
                        padding: 0,
                        display: 'inline-flex',
                        color: 'inherit',
                        opacity: 0.6
                    }}
                    aria-label="Remove"
                >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 3L3 9M3 3L9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            )}
        </span>
    );
};

export default Badge;
