import React from 'react';
import Typography from '../../components/Typography/Typography';
import Button from '../../components/Button/Button';

const HeroSection = () => {
    return (
        <section className="hero-section">
            {/* Content Container (Text & Buttons) */}
            <div className="hero-section__content">
                <Typography variant="hero" style={{ marginBottom: '1rem', fontWeight: 800 }}>Title</Typography>
                <Typography variant="subtitle" style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
                    Subtitle
                </Typography>

                <div className="hero-section__actions">
                    <Button variant="secondary" size="large">Button</Button>
                    <Button size="large">Button</Button>
                </div>
            </div>

            {/* Full Width Image Container */}
            <div className="hero-section__image-wrapper">
                <div className="hero-section__image">
                    {/* Placeholder Icon inside the grey band */}
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <circle cx="8.5" cy="8.5" r="1.5"></circle>
                        <polyline points="21 15 16 10 5 21"></polyline>
                    </svg>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
