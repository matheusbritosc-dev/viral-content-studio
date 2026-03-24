import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ContentGenerator from './components/ContentGenerator';
import AvatarManager from './components/AvatarManager';
import EffectsPanel from './components/EffectsPanel';
import VideoPreview from './components/VideoPreview';
import Footer from './components/Footer';
import { generateVideo, validateGenerationParams } from './services/videoService';
import { enhancePrompt } from './services/geminiService';

function App() {
    const [generatedVideo, setGeneratedVideo] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [selectedAvatar, setSelectedAvatar] = useState(null);
    const [selectedEffects, setSelectedEffects] = useState({ effects: [], params: {} });

    const handleGenerate = async (config) => {
        // Validate parameters
        const validation = validateGenerationParams(config);
        if (!validation.isValid) {
            alert('Error: ' + validation.errors.join(', '));
            return;
        }

        setIsGenerating(true);
        setGeneratedVideo({ status: 'processing' });

        try {
            // Generate video with all configuration
            const videoData = await generateVideo({
                ...config,
                avatarId: selectedAvatar?.id,
                effects: selectedEffects.effects,
                effectParams: selectedEffects.params
            });

            setGeneratedVideo(videoData);

            // Scroll to preview
            setTimeout(() => {
                const previewSection = document.getElementById('video-preview');
                if (previewSection) {
                    previewSection.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        } catch (error) {
            console.error('Video generation failed:', error);
            setGeneratedVideo({ status: 'error', error: error.message });
        } finally {
            setIsGenerating(false);
        }
    };

    const handleRegenerate = () => {
        setGeneratedVideo(null);
        const creatorSection = document.getElementById('content-creator');
        if (creatorSection) {
            creatorSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleAvatarSelect = (avatar) => {
        setSelectedAvatar(avatar);
        console.log('Selected avatar:', avatar);
    };

    const handleEffectsChange = (effectsData) => {
        setSelectedEffects(effectsData);
        console.log('Effects updated:', effectsData);
    };

    return (
        <div className="app">
            <Header />

            <main>
                <Hero />

                <section className="section" style={styles.contentSection}>
                    <div className="container">
                        <div style={styles.mainGrid}>
                            {/* Left Column - Generation Controls */}
                            <div style={styles.leftColumn}>
                                <ContentGenerator onGenerate={handleGenerate} />

                                <div style={styles.spacing}></div>

                                <AvatarManager onAvatarSelect={handleAvatarSelect} />
                            </div>

                            {/* Right Column - Effects & Preview */}
                            <div style={styles.rightColumn}>
                                <EffectsPanel onEffectsChange={handleEffectsChange} />

                                <div style={styles.spacing}></div>

                                {(generatedVideo || isGenerating) && (
                                    <div id="video-preview">
                                        <VideoPreview
                                            videoData={generatedVideo}
                                            onRegenerate={handleRegenerate}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="section" style={styles.featuresSection}>
                    <div className="container">
                        <div style={styles.featuresSectionHeader}>
                            <h2 style={styles.featuresSectionTitle}>
                                Why Choose <span className="text-gradient">Viral Studio</span>?
                            </h2>
                            <p style={styles.featuresSectionDesc}>
                                Everything you need to create professional viral content in one powerful platform
                            </p>
                        </div>

                        <div className="grid grid-3">
                            {featuresList.map((feature, index) => (
                                <div key={index} className="card" style={styles.featureCard}>
                                    <div style={styles.featureIconLarge}>{feature.icon}</div>
                                    <h3 style={styles.featureCardTitle}>{feature.title}</h3>
                                    <p style={styles.featureCardDesc}>{feature.description}</p>
                                    <ul style={styles.featureList}>
                                        {feature.items.map((item, i) => (
                                            <li key={i} style={styles.featureListItem}>
                                                <span style={styles.checkIcon}>✓</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

const featuresList = [
    {
        icon: '🚀',
        title: 'Instant Generation',
        description: 'Create stunning videos in seconds, not hours',
        items: [
            'AI-powered video creation',
            'Multiple platform formats',
            'Real-time preview',
            'Batch processing'
        ]
    },
    {
        icon: '🎬',
        title: 'Professional Quality',
        description: 'Studio-grade results without the studio',
        items: [
            'Cinematic effects library',
            'Color grading tools',
            'Dynamic transitions',
            '4K output support'
        ]
    },
    {
        icon: '💡',
        title: 'Smart AI Features',
        description: 'Intelligent tools that understand trends',
        items: [
            'Prompt enhancement',
            'Trending content ideas',
            'Auto-optimization',
            'Style transfer'
        ]
    }
];

const styles = {
    contentSection: {
        background: 'var(--color-bg-primary)',
        paddingTop: 'var(--spacing-2xl)',
        paddingBottom: 'var(--spacing-3xl)'
    },
    mainGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'var(--spacing-2xl)',
        alignItems: 'start'
    },
    leftColumn: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-2xl)'
    },
    rightColumn: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-2xl)',
        position: 'sticky',
        top: 'calc(var(--spacing-3xl) + 80px)' // Header height + padding
    },
    spacing: {
        height: 'var(--spacing-lg)'
    },
    featuresSection: {
        background: 'var(--color-bg-secondary)',
        position: 'relative',
        overflow: 'hidden'
    },
    featuresSectionHeader: {
        textAlign: 'center',
        maxWidth: '800px',
        margin: '0 auto var(--spacing-3xl)'
    },
    featuresSectionTitle: {
        fontSize: 'var(--font-size-4xl)',
        fontWeight: 900,
        marginBottom: 'var(--spacing-md)'
    },
    featuresSectionDesc: {
        fontSize: 'var(--font-size-lg)',
        color: 'var(--color-text-secondary)',
        margin: 0
    },
    featureCard: {
        textAlign: 'center',
        padding: 'var(--spacing-2xl)'
    },
    featureIconLarge: {
        fontSize: '4rem',
        marginBottom: 'var(--spacing-lg)',
        filter: 'drop-shadow(0 0 20px rgba(168, 85, 247, 0.4))'
    },
    featureCardTitle: {
        fontSize: 'var(--font-size-xl)',
        fontWeight: 700,
        marginBottom: 'var(--spacing-md)'
    },
    featureCardDesc: {
        fontSize: 'var(--font-size-base)',
        color: 'var(--color-text-secondary)',
        marginBottom: 'var(--spacing-lg)'
    },
    featureList: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
        textAlign: 'left'
    },
    featureListItem: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-sm)',
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-secondary)',
        marginBottom: 'var(--spacing-sm)'
    },
    checkIcon: {
        color: 'var(--color-success)',
        fontWeight: 700,
        fontSize: 'var(--font-size-lg)'
    }
};

// Responsive styles
const mediaQuery = window.matchMedia('(max-width: 1024px)');
if (mediaQuery.matches) {
    styles.mainGrid.gridTemplateColumns = '1fr';
    styles.rightColumn.position = 'static';
}

export default App;
