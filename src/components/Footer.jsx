import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer style={styles.footer}>
            <div className="container">
                <div style={styles.footerContent}>
                    {/* Logo and Description */}
                    <div style={styles.footerSection}>
                        <div style={styles.logoSection}>
                            <div style={styles.logoIcon}>⚡</div>
                            <h3 style={styles.logoText}>Viral Studio</h3>
                        </div>
                        <p style={styles.footerDesc}>
                            AI-powered platform for creating viral content across TikTok, Reels, and Shorts.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div style={styles.footerSection}>
                        <h4 style={styles.footerHeading}>Product</h4>
                        <ul style={styles.linkList}>
                            <li><a href="#" style={styles.link}>Features</a></li>
                            <li><a href="#" style={styles.link}>Pricing</a></li>
                            <li><a href="#" style={styles.link}>API Access</a></li>
                            <li><a href="#" style={styles.link}>Changelog</a></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div style={styles.footerSection}>
                        <h4 style={styles.footerHeading}>Resources</h4>
                        <ul style={styles.linkList}>
                            <li><a href="#" style={styles.link}>Documentation</a></li>
                            <li><a href="#" style={styles.link}>Tutorials</a></li>
                            <li><a href="#" style={styles.link}>Community</a></li>
                            <li><a href="#" style={styles.link}>Support</a></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div style={styles.footerSection}>
                        <h4 style={styles.footerHeading}>Connect</h4>
                        <div style={styles.socialLinks}>
                            <a href="#" style={styles.socialLink}>𝕏</a>
                            <a href="#" style={styles.socialLink}>📷</a>
                            <a href="#" style={styles.socialLink}>🎵</a>
                            <a href="#" style={styles.socialLink}>💼</a>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="divider"></div>

                {/* Bottom Bar */}
                <div style={styles.bottomBar}>
                    <p style={styles.copyright}>
                        © {currentYear} Viral Studio. All rights reserved.
                    </p>
                    <div style={styles.bottomLinks}>
                        <a href="#" style={styles.bottomLink}>Privacy Policy</a>
                        <span style={styles.separator}>•</span>
                        <a href="#" style={styles.bottomLink}>Terms of Service</a>
                        <span style={styles.separator}>•</span>
                        <a href="#" style={styles.bottomLink}>Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const styles = {
    footer: {
        background: 'var(--color-bg-secondary)',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        padding: 'var(--spacing-3xl) 0 var(--spacing-xl)',
        marginTop: 'auto'
    },
    footerContent: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 'var(--spacing-2xl)',
        marginBottom: 'var(--spacing-xl)'
    },
    footerSection: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-md)'
    },
    logoSection: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-sm)'
    },
    logoIcon: {
        fontSize: '1.5rem',
        background: 'var(--gradient-primary)',
        width: '36px',
        height: '36px',
        borderRadius: 'var(--radius-md)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    logoText: {
        fontSize: 'var(--font-size-lg)',
        fontWeight: 700,
        margin: 0,
        background: 'var(--gradient-accent)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
    },
    footerDesc: {
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-muted)',
        lineHeight: 1.6,
        margin: 0
    },
    footerHeading: {
        fontSize: 'var(--font-size-sm)',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        color: 'var(--color-text-primary)',
        margin: 0
    },
    linkList: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-sm)'
    },
    link: {
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-secondary)',
        textDecoration: 'none',
        transition: 'color var(--transition-base)'
    },
    socialLinks: {
        display: 'flex',
        gap: 'var(--spacing-md)',
        flexWrap: 'wrap'
    },
    socialLink: {
        fontSize: '1.5rem',
        width: '44px',
        height: '44px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-bg-tertiary)',
        borderRadius: 'var(--radius-md)',
        textDecoration: 'none',
        transition: 'all var(--transition-base)',
        border: '1px solid rgba(255, 255, 255, 0.05)'
    },
    bottomBar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 'var(--spacing-md)'
    },
    copyright: {
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-muted)',
        margin: 0
    },
    bottomLinks: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-md)',
        flexWrap: 'wrap'
    },
    bottomLink: {
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-secondary)',
        textDecoration: 'none',
        transition: 'color var(--transition-base)'
    },
    separator: {
        color: 'var(--color-text-muted)'
    }
};

export default Footer;
