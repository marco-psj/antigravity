import React from 'react';

const Image = ({
    src,
    alt = '',
    ratio = 'original', // 1:1, 16:9, 4:3, original
    fit = 'cover',      // cover, contain, fill, none
    className = '',
    style = {},
    ...props
}) => {
    const getPaddingBottom = (r) => {
        switch (r) {
            case '1:1': return '100%';
            case '16:9': return '56.25%';
            case '4:3': return '75%';
            case '3:2': return '66.66%';
            default: return null;
        }
    };

    const paddingBottom = getPaddingBottom(ratio);
    const isCustomRatio = paddingBottom !== null;

    const wrapperStyle = isCustomRatio ? {
        position: 'relative',
        width: '100%',
        paddingBottom: paddingBottom,
        overflow: 'hidden',
        backgroundColor: 'var(--color-neutral-200)', // Placeholder color
        ...style
    } : style;

    const imgStyle = isCustomRatio ? {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: fit,
    } : {
        maxWidth: '100%',
        height: 'auto',
        display: 'block',
        objectFit: fit,
    };

    return (
        <div className={`image-component ${className}`} style={isCustomRatio ? wrapperStyle : undefined}>
            <img src={src} alt={alt} style={imgStyle} {...props} />
        </div>
    );
};

export default Image;
