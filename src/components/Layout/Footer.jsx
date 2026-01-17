import React from 'react';
import Typography from '../../components/Typography/Typography';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer__grid">
                {/* Brand Column */}
                <div className="footer__brand">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>

                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: 'var(--color-text-secondary)' }}>
                            <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" fill="currentColor" />
                        </svg>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-text-secondary)' }}>
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                        </svg>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-text-secondary)' }}>
                            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                            <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                        </svg>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-text-secondary)' }}>
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                            <rect x="2" y="9" width="4" height="12"></rect>
                            <circle cx="4" cy="4" r="2"></circle>
                        </svg>
                    </div>
                </div>

                {/* Link Column 1 */}
                <div>
                    <div className="footer__col-title">Use cases</div>
                    <div className="footer__link-list">
                        <a href="#">UI design</a>
                        <a href="#">UX design</a>
                        <a href="#">Wireframing</a>
                        <a href="#">Diagramming</a>
                        <a href="#">Brainstorming</a>
                        <a href="#">Online whiteboard</a>
                        <a href="#">Team collaboration</a>
                    </div>
                </div>

                {/* Link Column 2 */}
                <div>
                    <div className="footer__col-title">Explore</div>
                    <div className="footer__link-list">
                        <a href="#">Design</a>
                        <a href="#">Prototyping</a>
                        <a href="#">Development features</a>
                        <a href="#">Design systems</a>
                        <a href="#">Collaboration features</a>
                        <a href="#">Design process</a>
                        <a href="#">FigJam</a>
                    </div>
                </div>

                {/* Link Column 3 */}
                <div>
                    <div className="footer__col-title">Resources</div>
                    <div className="footer__link-list">
                        <a href="#">Blog</a>
                        <a href="#">Best practices</a>
                        <a href="#">Colors</a>
                        <a href="#">Color wheel</a>
                        <a href="#">Support</a>
                        <a href="#">Developers</a>
                        <a href="#">Resource library</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
