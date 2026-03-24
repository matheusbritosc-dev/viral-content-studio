import React from 'react';

const Hero = () => {
    const scrollToCreator = () => {
        const creatorSection = document.getElementById('content-creator');
        if (creatorSection) {
            creatorSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section style={styles.hero}>
            <div className="container">
                <div style={styles.heroContent}>
                    {/* Badge */}
                    <div className="animate-fadeIn">
                        <span className="badge badge-primary">
                            🎬 AI-Powered Video Generation
                        </span>
                    </div>

                    {/* Main Headline */}
                    <h1 style={styles.headline} className="animate-fadeIn">
                        Create <span className="text-gradient">Viral Content</span>
                        <br />
                        in Seconds
                    </h1>

                    {/* Description */}
                    <p style={styles.description} className="animate-fadeIn">
                        Transform your ideas into professional-quality short-form videos for TikTok, Reels, and Shorts.
                        Powered by cutting-edge AI models, custom avatars, and cinematic effects.
                    </p>

                    {/* CTA Buttons */}
                    <div style={styles.ctaGroup} className="animate-fadeIn">
                        <button className="btn btn-primary btn-lg" onClick={scrollToCreator}>
                            <span>✨</span>
                            Start Creating
                        </button>
                        <button className="btn btn-outline btn-lg">
                            <span>▶️</span>
                            Watch Demo
                        </button>
                    </div>

                    {/* Features Grid */}
                    <div style={styles.featuresGrid} className="animate-fadeIn">
                        {features.map((feature, index) => (
                            <div key={index} style={styles.featureCard}>
                                <div style={styles.featureIcon}>{feature.icon}</div>
                                <h3 style={styles.featureTitle}>{feature.title}</h3>
                                <p style={styles.featureDesc}>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Decorative Elements */}
            <div style={styles.gradient1}></div>
            <div style={styles.gradient2}></div>
        </section>
    );
};

const features = [
    {
        icon: '🤖',
        title: 'AI Models',
        description: 'Veo3 & NanoBananaPro for stunning video generation'
    },
    {
        icon: '👤',
        title: 'Custom Avatars',
        description: 'Host and manage your own AI avatars'
    },
    {
        icon: '🎨',
        title: 'Cinematic Effects',
        description: 'Professional color grading and transitions'
    },
    {
        icon: '⚡',
        title: 'Lightning Fast',
        description: 'Generate content in seconds, not hours'
    }
];

const styles = {
    hero: {
        position: 'relative',
        padding: 'var(--spacing-3xl) 0',
        overflow: 'hidden',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center'
    },
    heroContent: {
        position: 'relative',
        zIndex: 2,
        textAlign: 'center',
        maxWidth: '900px',
        margin: '0 auto'
    },
    headline: {
        fontSize: 'var(--font-size-5xl)',
        fontWeight: 900,
        lineHeight: 1.1,
        marginTop: 'var(--spacing-lg)',
        marginBottom: 'var(--spacing-lg)',
        letterSpacing: '-0.02em'
    },
    description: {
        fontSize: 'var(--font-size-xl)',
        color: 'var(--color-text-secondary)',
        maxWidth: '700px',
        margin: '0 auto var(--spacing-2xl)',
        lineHeight: 1.6
    },
    ctaGroup: {
        display: 'flex',
        gap: 'var(--spacing-md)',
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginBottom: 'var(--spacing-3xl)'
    },
    featuresGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 'var(--spacing-lg)',
        marginTop: 'var(--spacing-3xl)'
    },
    featureCard: {
        background: 'var(--color-bg-glass)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--spacing-xl)',
        backdropFilter: 'blur(20px)',
        transition: 'all var(--transition-base)',
        cursor: 'default'
    },
    featureIcon: {
        fontSize: '3rem',
        marginBottom: 'var(--spacing-md)',
        filter: 'drop-shadow(0 0 20px rgba(168, 85, 247, 0.4))'
    },
    featureTitle: {
        fontSize: 'var(--font-size-lg)',
        fontWeight: 700,
        marginBottom: 'var(--spacing-sm)'
    },
    featureDesc: {
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-secondary)',
        margin: 0,
        lineHeight: 1.5
    },
    gradient1: {
        position: 'absolute',
        top: '10%',
        left: '5%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 70%)',
        filter: 'blur(60px)',
        animation: 'pulse 8s ease-in-out infinite',
        zIndex: 0
    },
    gradient2: {
        position: 'absolute',
        bottom: '10%',
        right: '5%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, transparent 70%)',
        filter: 'blur(60px)',
        animation: 'pulse 6s ease-in-out infinite reverse',
        zIndex: 0
    }
};

export default Hero;
