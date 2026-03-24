import React, { useState } from 'react';

const EffectsPanel = ({ onEffectsChange }) => {
    const [selectedEffects, setSelectedEffects] = useState([]);
    const [effectParams, setEffectParams] = useState({
        colorIntensity: 50,
        transitionSpeed: 50,
        filterStrength: 50,
        motionBlur: 30
    });

    const effectCategories = [
        {
            name: 'Color Grading',
            effects: [
                { id: 'cinematic', name: 'Cinematic', icon: '🎬', desc: 'Film-like color grading' },
                { id: 'vibrant', name: 'Vibrant', icon: '🌈', desc: 'Enhanced saturation' },
                { id: 'moody', name: 'Moody', icon: '🌙', desc: 'Dark and atmospheric' }
            ]
        },
        {
            name: 'Transitions',
            effects: [
                { id: 'fade', name: 'Fade', icon: '✨', desc: 'Smooth fade transitions' },
                { id: 'zoom', name: 'Zoom', icon: '🔍', desc: 'Dynamic zoom effects' },
                { id: 'slide', name: 'Slide', icon: '➡️', desc: 'Sliding transitions' }
            ]
        },
        {
            name: 'Filters',
            effects: [
                { id: 'vintage', name: 'Vintage', icon: '📷', desc: 'Retro film look' },
                { id: 'glitch', name: 'Glitch', icon: '⚡', desc: 'Digital glitch effects' },
                { id: 'blur', name: 'Blur', icon: '🌫️', desc: 'Artistic blur' }
            ]
        },
        {
            name: 'Motion',
            effects: [
                { id: 'slowmo', name: 'Slow Motion', icon: '🐌', desc: 'Dramatic slow-mo' },
                { id: 'timelapse', name: 'Timelapse', icon: '⏱️', desc: 'Speed up time' },
                { id: 'stabilize', name: 'Stabilize', icon: '🎯', desc: 'Smooth camera' }
            ]
        }
    ];

    const handleToggleEffect = (effectId) => {
        setSelectedEffects(prev => {
            const newEffects = prev.includes(effectId)
                ? prev.filter(id => id !== effectId)
                : [...prev, effectId];

            if (onEffectsChange) {
                onEffectsChange({ effects: newEffects, params: effectParams });
            }

            return newEffects;
        });
    };

    const handleParamChange = (param, value) => {
        const newParams = { ...effectParams, [param]: value };
        setEffectParams(newParams);

        if (onEffectsChange) {
            onEffectsChange({ effects: selectedEffects, params: newParams });
        }
    };

    return (
        <div className="card">
            <h2 style={styles.sectionTitle}>
                <span style={styles.titleIcon}>🎨</span>
                Cinematic Effects
            </h2>

            {/* Selected Effects Count */}
            <div style={styles.statsBar}>
                <span className="badge badge-primary">
                    {selectedEffects.length} Effects Selected
                </span>
            </div>

            {/* Effect Categories */}
            {effectCategories.map((category, catIndex) => (
                <div key={catIndex} style={styles.categorySection}>
                    <h3 style={styles.categoryTitle}>{category.name}</h3>
                    <div className="grid grid-3">
                        {category.effects.map(effect => (
                            <div
                                key={effect.id}
                                style={{
                                    ...styles.effectCard,
                                    ...(selectedEffects.includes(effect.id) ? styles.effectCardSelected : {})
                                }}
                                onClick={() => handleToggleEffect(effect.id)}
                            >
                                <div style={styles.effectIcon}>{effect.icon}</div>
                                <div style={styles.effectInfo}>
                                    <h4 style={styles.effectName}>{effect.name}</h4>
                                    <p style={styles.effectDesc}>{effect.desc}</p>
                                </div>
                                {selectedEffects.includes(effect.id) && (
                                    <div style={styles.checkmark}>✓</div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            <div className="divider"></div>

            {/* Effect Parameters */}
            <div style={styles.paramsSection}>
                <h3 style={styles.paramsTitle}>Fine-Tune Parameters</h3>

                <div style={styles.paramsList}>
                    <div style={styles.paramItem}>
                        <label style={styles.paramLabel}>
                            Color Intensity
                            <span style={styles.paramValue}>{effectParams.colorIntensity}%</span>
                        </label>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={effectParams.colorIntensity}
                            onChange={(e) => handleParamChange('colorIntensity', e.target.value)}
                            style={styles.slider}
                        />
                    </div>

                    <div style={styles.paramItem}>
                        <label style={styles.paramLabel}>
                            Transition Speed
                            <span style={styles.paramValue}>{effectParams.transitionSpeed}%</span>
                        </label>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={effectParams.transitionSpeed}
                            onChange={(e) => handleParamChange('transitionSpeed', e.target.value)}
                            style={styles.slider}
                        />
                    </div>

                    <div style={styles.paramItem}>
                        <label style={styles.paramLabel}>
                            Filter Strength
                            <span style={styles.paramValue}>{effectParams.filterStrength}%</span>
                        </label>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={effectParams.filterStrength}
                            onChange={(e) => handleParamChange('filterStrength', e.target.value)}
                            style={styles.slider}
                        />
                    </div>

                    <div style={styles.paramItem}>
                        <label style={styles.paramLabel}>
                            Motion Blur
                            <span style={styles.paramValue}>{effectParams.motionBlur}%</span>
                        </label>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={effectParams.motionBlur}
                            onChange={(e) => handleParamChange('motionBlur', e.target.value)}
                            style={styles.slider}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    sectionTitle: {
        fontSize: 'var(--font-size-2xl)',
        fontWeight: 700,
        marginBottom: 'var(--spacing-lg)',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-sm)'
    },
    titleIcon: {
        fontSize: '2rem'
    },
    statsBar: {
        marginBottom: 'var(--spacing-xl)'
    },
    categorySection: {
        marginBottom: 'var(--spacing-2xl)'
    },
    categoryTitle: {
        fontSize: 'var(--font-size-lg)',
        fontWeight: 600,
        marginBottom: 'var(--spacing-md)',
        color: 'var(--color-text-secondary)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em'
    },
    effectCard: {
        position: 'relative',
        background: 'var(--color-bg-secondary)',
        border: '2px solid rgba(255, 255, 255, 0.1)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--spacing-md)',
        cursor: 'pointer',
        transition: 'all var(--transition-base)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 'var(--spacing-sm)'
    },
    effectCardSelected: {
        borderColor: 'var(--color-purple-500)',
        background: 'rgba(168, 85, 247, 0.1)',
        transform: 'translateY(-4px)',
        boxShadow: '0 0 20px rgba(168, 85, 247, 0.3)'
    },
    effectIcon: {
        fontSize: '2.5rem',
        marginBottom: 'var(--spacing-xs)'
    },
    effectInfo: {
        flex: 1
    },
    effectName: {
        fontSize: 'var(--font-size-base)',
        fontWeight: 600,
        margin: '0 0 var(--spacing-xs) 0',
        color: 'var(--color-text-primary)'
    },
    effectDesc: {
        fontSize: 'var(--font-size-xs)',
        color: 'var(--color-text-muted)',
        margin: 0,
        lineHeight: 1.4
    },
    checkmark: {
        position: 'absolute',
        top: 'var(--spacing-sm)',
        right: 'var(--spacing-sm)',
        background: 'var(--color-success)',
        color: 'white',
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 'var(--font-size-sm)',
        fontWeight: 700
    },
    paramsSection: {
        marginTop: 'var(--spacing-xl)'
    },
    paramsTitle: {
        fontSize: 'var(--font-size-lg)',
        fontWeight: 600,
        marginBottom: 'var(--spacing-lg)',
        color: 'var(--color-text-secondary)'
    },
    paramsList: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-lg)'
    },
    paramItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-sm)'
    },
    paramLabel: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 'var(--font-size-sm)',
        fontWeight: 600,
        color: 'var(--color-text-primary)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em'
    },
    paramValue: {
        color: 'var(--color-purple-500)'
    },
    slider: {
        width: '100%',
        height: '8px',
        borderRadius: 'var(--radius-full)',
        background: 'var(--color-bg-tertiary)',
        outline: 'none',
        cursor: 'pointer',
        accentColor: 'var(--color-purple-600)'
    }
};

export default EffectsPanel;
