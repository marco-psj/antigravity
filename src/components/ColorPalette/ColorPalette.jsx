import React from 'react';
import Typography from '../Typography/Typography';

const ColorPalette = ({ colors }) => {
    return (
        <div className="color-palette-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
            gap: '1.5rem 1rem'
        }}>
            {colors.map((color) => (
                <ColorItem key={color.name} {...color} />
            ))}
        </div>
    );
};

const ColorItem = ({ name, value, hex }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div
                style={{
                    width: '100%',
                    paddingBottom: '100%', /* 1:1 Aspect Ratio */
                    backgroundColor: value, /* CSS Variable */
                    borderRadius: '12px',
                    boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.05), var(--shadow-100)',
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                }}
                className="color-swatch"
                title={hex} // Tooltip
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>{name}</span>
                <span style={{ fontSize: '11px', fontFamily: 'var(--font-family-code)', color: 'var(--color-text-tertiary)' }}>{hex}</span>
            </div>
        </div>
    );
};

export default ColorPalette;
