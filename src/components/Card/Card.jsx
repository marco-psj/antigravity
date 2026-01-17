import React from 'react';

const Card = ({ children, className = '', padding = '2rem', elevation = 'low' }) => {
    // Elevation maps to shadow variables
    const shadowMap = {
        none: 'none',
        low: 'var(--shadow-200)',
        medium: 'var(--shadow-400)',
        high: 'var(--shadow-600)'
    };

    return (
        <div
            className={className}
            style={{
                backgroundColor: 'white',
                borderRadius: '16px',
                padding: padding,
                boxShadow: shadowMap[elevation] || shadowMap.low,
                border: '1px solid var(--color-border-default)'
            }}
        >
            {children}
        </div>
    );
};

export default Card;
