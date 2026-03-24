import React, { useState } from 'react';

const Header = () => {
    const [activeNav, setActiveNav] = useState('create');

    const navItems = [
        { id: 'create', label: 'Create', icon: '✨' },
        { id: 'avatars', label: 'Avatars', icon: '👤' },
        { id: 'library', label: 'Library', icon: '📚' },
        { id: 'settings', label: 'Settings', icon: '⚙️' }
    ];

    return (
        <header style={styles.header}>
            <div className="container">
                <div className="flex-between">
                    {/* Logo */}
                    <div style={styles.logo}>
                        <div style={styles.logoIcon}>⚡</div>
                        <div>
                            <h1 style={styles.logoText}>Viral Studio</h1>
                            <p style={styles.logoSubtext}>AI-Powered Creation</p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav style={styles.nav}>
                        {navItems.map(item => (
                            <button
                                key={item.id}
                                style={{
                                    ...styles.navButton,
                                    ...(activeNav === item.id ? styles.navButtonActive : {})
                                }}
                                onClick={() => setActiveNav(item.id)}
                            >
                                <span style={styles.navIcon}>{item.icon}</span>
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </nav>

                    {/* CTA Button */}
                    <button className="btn btn-primary">
                        <span>🚀</span>
                        Get Started
                    </button>
                </div>
            </div>
        </header>
    );
};

const styles = {
    header: {
        background: 'var(--color-bg-glass)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        padding: 'var(--spacing-lg) 0',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: 'var(--shadow-lg)'
    },
    logo: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-md)',
        cursor: 'pointer'
    },
    logoIcon: {
        fontSize: '2rem',
        background: 'var(--gradient-primary)',
        width: '48px',
        height: '48px',
        borderRadius: 'var(--radius-lg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        animation: 'pulse 2s ease-in-out infinite'
    },
    logoText: {
        fontSize: 'var(--font-size-xl)',
        fontWeight: 800,
        margin: 0,
        background: 'var(--gradient-accent)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
    },
    logoSubtext: {
        fontSize: 'var(--font-size-xs)',
        color: 'var(--color-text-muted)',
        margin: 0,
        textTransform: 'uppercase',
        letterSpacing: '0.1em'
    },
    nav: {
        display: 'flex',
        gap: 'var(--spacing-sm)',
        background: 'rgba(26, 26, 36, 0.5)',
        padding: 'var(--spacing-xs)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(255, 255, 255, 0.05)'
    },
    navButton: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-xs)',
        padding: 'var(--spacing-sm) var(--spacing-lg)',
        background: 'transparent',
        border: 'none',
        borderRadius: 'var(--radius-md)',
        color: 'var(--color-text-secondary)',
        fontSize: 'var(--font-size-sm)',
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'all var(--transition-base)',
        fontFamily: 'var(--font-family)'
    },
    navButtonActive: {
        background: 'var(--gradient-primary)',
        color: 'var(--color-text-primary)',
        boxShadow: 'var(--shadow-md)'
    },
    navIcon: {
        fontSize: 'var(--font-size-lg)'
    }
};

export default Header;
