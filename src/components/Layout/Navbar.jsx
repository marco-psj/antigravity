import React, { useState } from 'react';
import Button from '../../components/Button/Button';
import Typography from '../../components/Typography/Typography';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="navbar__container">
                {/* Logo */}
                {/* Logo */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 2H17C17 2 19 2 19 4V20C19 22 17 22 17 22H7C7 22 5 22 5 20V4C5 2 7 2 7 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M12 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9 12H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>

                {/* Desktop Links */}
                <div className="navbar__links">
                    <a href="#" style={{ textDecoration: 'none', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Products</a>
                    <a href="#" style={{ textDecoration: 'none', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Solutions</a>
                    <a href="#" style={{ textDecoration: 'none', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Community</a>
                    <a href="#" style={{ textDecoration: 'none', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Resources</a>
                    <a href="#" style={{ textDecoration: 'none', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Pricing</a>
                    <a href="#" style={{ textDecoration: 'none', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Contact</a>
                </div>

                {/* Desktop Actions */}
                <div className="navbar__actions">
                    <Button variant="ghost" size="small">Sign in</Button>
                    <Button size="small">Register</Button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="navbar__mobile-menu-btn"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem' }}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 12H21M3 6H21M3 18H21" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>

                {/* Mobile Menu Dropdown (Simple implementation) */}
                {isMenuOpen && (
                    <div style={{
                        position: 'absolute',
                        top: '64px',
                        left: 0,
                        right: 0,
                        backgroundColor: 'white',
                        borderBottom: '1px solid var(--color-neutral-200)',
                        padding: '1rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem',
                        boxShadow: 'var(--shadow-400)'
                    }}>
                        <a href="#" style={{ textDecoration: 'none', color: 'var(--color-text-secondary)', padding: '0.5rem' }}>Products</a>
                        <a href="#" style={{ textDecoration: 'none', color: 'var(--color-text-secondary)', padding: '0.5rem' }}>Solutions</a>
                        <a href="#" style={{ textDecoration: 'none', color: 'var(--color-text-secondary)', padding: '0.5rem' }}>Community</a>
                        <div style={{ borderTop: '1px solid var(--color-neutral-200)', margin: '0.5rem 0' }}></div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Button variant="secondary" fullWidth>Sign in</Button>
                            <Button fullWidth>Register</Button>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
