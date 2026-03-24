import React, { useState } from 'react';

const ContentGenerator = ({ onGenerate }) => {
    const [prompt, setPrompt] = useState('');
    const [platform, setPlatform] = useState('tiktok');
    const [aiModel, setAiModel] = useState('veo3');
    const [duration, setDuration] = useState('15');
    const [aspectRatio, setAspectRatio] = useState('9:16');
    const [isEnhancing, setIsEnhancing] = useState(false);

    const handleEnhancePrompt = async () => {
        setIsEnhancing(true);
        // TODO: Implement Gemini API integration
        setTimeout(() => {
            setPrompt(prompt + ' with cinematic lighting, vibrant colors, and professional composition');
            setIsEnhancing(false);
        }, 1500);
    };

    const handleGenerate = () => {
        if (onGenerate) {
            onGenerate({
                prompt,
                platform,
                aiModel,
                duration,
                aspectRatio
            });
        }
    };

    const platforms = [
        { id: 'tiktok', name: 'TikTok', icon: '🎵' },
        { id: 'reels', name: 'Reels', icon: '📷' },
        { id: 'shorts', name: 'Shorts', icon: '▶️' }
    ];

    return (
        <div className="card" id="content-creator">
            <h2 style={styles.sectionTitle}>
                <span style={styles.titleIcon}>✨</span>
                Content Generator
            </h2>

            {/* Prompt Input */}
            <div className="input-group">
                <label className="input-label">Your Creative Vision</label>
                <textarea
                    className="input"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the video you want to create... (e.g., 'A futuristic cityscape at sunset with flying cars')"
                    maxLength={500}
                    style={{ minHeight: '120px' }}
                />
                <div style={styles.charCounter}>
                    {prompt.length} / 500 characters
                </div>
            </div>

            {/* AI Enhance Button */}
            <button
                className="btn btn-secondary"
                onClick={handleEnhancePrompt}
                disabled={!prompt || isEnhancing}
                style={{ marginBottom: 'var(--spacing-lg)', width: '100%' }}
            >
                {isEnhancing ? (
                    <>
                        <div className="spinner" style={{ width: '20px', height: '20px' }}></div>
                        Enhancing...
                    </>
                ) : (
                    <>
                        <span>🤖</span>
                        AI Enhance Prompt
                    </>
                )}
            </button>

            {/* Platform Selector */}
            <div className="input-group">
                <label className="input-label">Target Platform</label>
                <div style={styles.platformGrid}>
                    {platforms.map(p => (
                        <button
                            key={p.id}
                            style={{
                                ...styles.platformCard,
                                ...(platform === p.id ? styles.platformCardActive : {})
                            }}
                            onClick={() => setPlatform(p.id)}
                        >
                            <span style={styles.platformIcon}>{p.icon}</span>
                            <span style={styles.platformName}>{p.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* AI Model Selector */}
            <div className="input-group">
                <label className="input-label">AI Model</label>
                <div style={styles.radioGroup}>
                    <label style={styles.radioLabel}>
                        <input
                            type="radio"
                            name="aiModel"
                            value="veo3"
                            checked={aiModel === 'veo3'}
                            onChange={(e) => setAiModel(e.target.value)}
                            style={styles.radio}
                        />
                        <div style={styles.radioContent}>
                            <span style={styles.radioTitle}>Veo3</span>
                            <span style={styles.radioDesc}>High quality, photorealistic results</span>
                        </div>
                    </label>
                    <label style={styles.radioLabel}>
                        <input
                            type="radio"
                            name="aiModel"
                            value="nanobananapro"
                            checked={aiModel === 'nanobananapro'}
                            onChange={(e) => setAiModel(e.target.value)}
                            style={styles.radio}
                        />
                        <div style={styles.radioContent}>
                            <span style={styles.radioTitle}>NanoBananaPro</span>
                            <span style={styles.radioDesc}>Fast generation, creative styles</span>
                        </div>
                    </label>
                </div>
            </div>

            {/* Video Settings */}
            <div className="grid grid-2">
                <div className="input-group">
                    <label className="input-label">Duration (seconds)</label>
                    <select className="select" value={duration} onChange={(e) => setDuration(e.target.value)}>
                        <option value="15">15 seconds</option>
                        <option value="30">30 seconds</option>
                        <option value="60">60 seconds</option>
                    </select>
                </div>

                <div className="input-group">
                    <label className="input-label">Aspect Ratio</label>
                    <select className="select" value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value)}>
                        <option value="9:16">9:16 (Vertical)</option>
                        <option value="16:9">16:9 (Horizontal)</option>
                        <option value="1:1">1:1 (Square)</option>
                    </select>
                </div>
            </div>

            {/* Generate Button */}
            <button
                className="btn btn-primary btn-lg"
                onClick={handleGenerate}
                disabled={!prompt}
                style={{ width: '100%', marginTop: 'var(--spacing-lg)' }}
            >
                <span>🚀</span>
                Generate Video
            </button>
        </div>
    );
};

const styles = {
    sectionTitle: {
        fontSize: 'var(--font-size-2xl)',
        fontWeight: 700,
        marginBottom: 'var(--spacing-xl)',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-sm)'
    },
    titleIcon: {
        fontSize: '2rem'
    },
    charCounter: {
        fontSize: 'var(--font-size-xs)',
        color: 'var(--color-text-muted)',
        textAlign: 'right',
        marginTop: 'var(--spacing-xs)'
    },
    platformGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 'var(--spacing-md)'
    },
    platformCard: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--spacing-sm)',
        padding: 'var(--spacing-lg)',
        background: 'var(--color-bg-secondary)',
        border: '2px solid rgba(255, 255, 255, 0.1)',
        borderRadius: 'var(--radius-lg)',
        cursor: 'pointer',
        transition: 'all var(--transition-base)',
        fontFamily: 'var(--font-family)'
    },
    platformCardActive: {
        background: 'var(--gradient-primary)',
        borderColor: 'transparent',
        boxShadow: 'var(--shadow-glow)'
    },
    platformIcon: {
        fontSize: '2rem'
    },
    platformName: {
        fontSize: 'var(--font-size-sm)',
        fontWeight: 600,
        color: 'var(--color-text-primary)'
    },
    radioGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-md)'
    },
    radioLabel: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-md)',
        padding: 'var(--spacing-lg)',
        background: 'var(--color-bg-secondary)',
        border: '2px solid rgba(255, 255, 255, 0.1)',
        borderRadius: 'var(--radius-lg)',
        cursor: 'pointer',
        transition: 'all var(--transition-base)'
    },
    radio: {
        width: '20px',
        height: '20px',
        accentColor: 'var(--color-purple-600)',
        cursor: 'pointer'
    },
    radioContent: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-xs)'
    },
    radioTitle: {
        fontSize: 'var(--font-size-base)',
        fontWeight: 600,
        color: 'var(--color-text-primary)'
    },
    radioDesc: {
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-secondary)'
    }
};

export default ContentGenerator;
