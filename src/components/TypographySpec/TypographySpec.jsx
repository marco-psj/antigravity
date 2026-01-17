import React from 'react';
import Typography from '../Typography/Typography';

const TypographySpec = ({ variant, name, size, weight, lineHeight }) => {
    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(200px, 40%) 1fr',
            gap: '2rem',
            padding: '1.5rem 0',
            borderBottom: '1px solid var(--color-border-default)',
            alignItems: 'start'
        }}>
            {/* Preview Section */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <Typography variant={variant}>{name}</Typography>
                <span style={{ fontSize: '12px', color: 'var(--color-text-tertiary)' }}>{variant}</span>
            </div>

            {/* Specs Table */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.5rem 2rem',
                fontSize: '14px',
                color: 'var(--color-text-secondary)'
            }}>
                <SpecItem label="Family" value="Inter" icon="🔤" />
                <SpecItem label="Weight" value={weight} icon="⚖️" />
                <SpecItem label="Size" value={size} icon="📏" />
                <SpecItem label="Line Height" value={lineHeight} icon="↕️" />
            </div>
        </div>
    );
};

const SpecItem = ({ label, value, icon }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ opacity: 0.5 }}>{icon}</span>
            <span>{label}</span>
        </div>
        <div style={{
            fontFamily: 'var(--font-family-code)',
            backgroundColor: 'var(--color-input-bg)',
            padding: '2px 6px',
            borderRadius: '4px',
            fontSize: '12px'
        }}>
            {value}
        </div>
    </div>
);

export default TypographySpec;
