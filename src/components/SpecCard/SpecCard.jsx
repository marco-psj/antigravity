import React from 'react';
import Typography from '../Typography/Typography';

const SpecCard = ({ title, description, children, className = '' }) => {
    return (
        <div
            className={`spec-card ${className}`}
            style={{
                backgroundColor: 'var(--color-bg-default, #fff)',
                borderRadius: '16px',
                padding: '2.5rem',
                boxShadow: 'var(--shadow-200, 0 1px 3px rgba(0,0,0,0.1))',
                border: '1px solid var(--color-border-default, #e5e7eb)',
            }}
        >
            <div style={{ marginBottom: '2rem' }}>
                <Typography variant="heading" style={{ marginBottom: '0.5rem' }}>{title}</Typography>
                {description && (
                    <Typography variant="body" style={{ color: 'var(--color-text-secondary)' }}>
                        {description}
                    </Typography>
                )}
            </div>
            <div className="spec-card-content">
                {children}
            </div>
        </div>
    );
};

export default SpecCard;
