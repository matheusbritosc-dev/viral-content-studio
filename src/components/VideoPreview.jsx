import React, { useState } from 'react';

const VideoPreview = ({ videoData, onRegenerate }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [showShareMenu, setShowShareMenu] = useState(false);

    // Mock video data if not provided
    const mockVideo = {
        url: 'https://www.w3schools.com/html/mov_bbb.mp4',
        thumbnail: 'https://via.placeholder.com/720x1280?text=Video+Preview',
        title: 'Generated Video',
        duration: '0:15',
        platform: 'TikTok',
        status: 'ready' // loading, processing, ready, error
    };

    const video = videoData || mockVideo;

    const handleDownload = (format = 'mp4') => {
        // TODO: Implement actual download functionality
        alert(`Downloading video in ${format.toUpperCase()} format...`);
    };

    const handleShare = (platform) => {
        // TODO: Implement sharing functionality
        alert(`Sharing to ${platform}...`);
        setShowShareMenu(false);
    };

    const platforms = [
        { id: 'tiktok', name: 'TikTok', icon: '🎵' },
        { id: 'instagram', name: 'Instagram', icon: '📷' },
        { id: 'youtube', name: 'YouTube', icon: '▶️' },
        { id: 'twitter', name: 'Twitter', icon: '𝕏' }
    ];

    if (video.status === 'loading') {
        return (
            <div className="card" style={styles.loadingCard}>
                <div className="spinner"></div>
                <h3 style={styles.loadingText}>Initializing AI Models...</h3>
                <p style={styles.loadingDesc}>This may take a few moments</p>
            </div>
        );
    }

    if (video.status === 'processing') {
        return (
            <div className="card" style={styles.loadingCard}>
                <div style={styles.progressContainer}>
                    <div style={styles.progressBar}>
                        <div style={styles.progressFill} className="animate-pulse"></div>
                    </div>
                    <h3 style={styles.loadingText}>Generating Your Video</h3>
                    <p style={styles.loadingDesc}>AI is crafting your masterpiece...</p>
                </div>
            </div>
        );
    }

    if (video.status === 'error') {
        return (
            <div className="card" style={styles.errorCard}>
                <div style={styles.errorIcon}>⚠️</div>
                <h3 style={styles.errorTitle}>Generation Failed</h3>
                <p style={styles.errorDesc}>
                    Something went wrong while generating your video. Please try again.
                </p>
                <button className="btn btn-primary" onClick={onRegenerate}>
                    <span>🔄</span>
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="card">
            <h2 style={styles.sectionTitle}>
                <span style={styles.titleIcon}>📹</span>
                Video Preview
            </h2>

            {/* Video Player */}
            <div style={styles.videoContainer}>
                <div style={styles.videoWrapper}>
                    <img
                        src={video.thumbnail}
                        alt="Video thumbnail"
                        style={styles.videoThumbnail}
                    />
                    <button
                        style={styles.playButton}
                        onClick={() => setIsPlaying(!isPlaying)}
                    >
                        {isPlaying ? '⏸' : '▶️'}
                    </button>
                </div>

                {/* Video Info */}
                <div style={styles.videoInfo}>
                    <div style={styles.videoMeta}>
                        <span className="badge badge-success">{video.platform}</span>
                        <span style={styles.duration}>{video.duration}</span>
                    </div>
                    <h3 style={styles.videoTitle}>{video.title}</h3>
                </div>
            </div>

            {/* Action Buttons */}
            <div style={styles.actionGrid}>
                {/* Download */}
                <div style={styles.actionSection}>
                    <h4 style={styles.actionTitle}>Download</h4>
                    <div style={styles.buttonGroup}>
                        <button
                            className="btn btn-primary"
                            onClick={() => handleDownload('mp4')}
                            style={{ flex: 1 }}
                        >
                            <span>📥</span>
                            MP4
                        </button>
                        <button
                            className="btn btn-secondary"
                            onClick={() => handleDownload('webm')}
                            style={{ flex: 1 }}
                        >
                            <span>📥</span>
                            WebM
                        </button>
                    </div>
                </div>

                {/* Share */}
                <div style={styles.actionSection}>
                    <h4 style={styles.actionTitle}>Share To</h4>
                    <div style={styles.shareGrid}>
                        {platforms.map(platform => (
                            <button
                                key={platform.id}
                                style={styles.shareButton}
                                onClick={() => handleShare(platform.name)}
                                title={platform.name}
                            >
                                <span style={styles.shareIcon}>{platform.icon}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="divider"></div>

            {/* Regenerate Options */}
            <div style={styles.regenerateSection}>
                <h4 style={styles.actionTitle}>Not satisfied? Generate variations</h4>
                <div style={styles.buttonGroup}>
                    <button className="btn btn-outline" onClick={onRegenerate}>
                        <span>🔄</span>
                        Regenerate
                    </button>
                    <button className="btn btn-secondary">
                        <span>✨</span>
                        Create Variation
                    </button>
                </div>
            </div>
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
    videoContainer: {
        marginBottom: 'var(--spacing-xl)'
    },
    videoWrapper: {
        position: 'relative',
        width: '100%',
        paddingBottom: '177.78%', // 9:16 aspect ratio
        maxWidth: '400px',
        margin: '0 auto',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        background: 'var(--color-bg-tertiary)',
        boxShadow: 'var(--shadow-xl)'
    },
    videoThumbnail: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover'
    },
    playButton: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '80px',
        height: '80px',
        background: 'var(--gradient-primary)',
        border: 'none',
        borderRadius: '50%',
        fontSize: '2rem',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: 'var(--shadow-xl)',
        transition: 'all var(--transition-base)',
        backdropFilter: 'blur(10px)'
    },
    videoInfo: {
        marginTop: 'var(--spacing-lg)',
        textAlign: 'center'
    },
    videoMeta: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--spacing-md)',
        marginBottom: 'var(--spacing-sm)'
    },
    duration: {
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-muted)',
        fontWeight: 600
    },
    videoTitle: {
        fontSize: 'var(--font-size-xl)',
        fontWeight: 700,
        margin: 0,
        color: 'var(--color-text-primary)'
    },
    actionGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'var(--spacing-xl)',
        marginBottom: 'var(--spacing-xl)'
    },
    actionSection: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-md)'
    },
    actionTitle: {
        fontSize: 'var(--font-size-sm)',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        color: 'var(--color-text-secondary)',
        margin: 0
    },
    buttonGroup: {
        display: 'flex',
        gap: 'var(--spacing-sm)'
    },
    shareGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 'var(--spacing-sm)'
    },
    shareButton: {
        width: '100%',
        aspectRatio: '1',
        background: 'var(--color-bg-secondary)',
        border: '2px solid rgba(255, 255, 255, 0.1)',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        transition: 'all var(--transition-base)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-family)'
    },
    shareIcon: {
        fontSize: '1.5rem'
    },
    regenerateSection: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-md)',
        alignItems: 'center',
        textAlign: 'center'
    },
    loadingCard: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--spacing-3xl)',
        textAlign: 'center',
        minHeight: '400px'
    },
    loadingText: {
        fontSize: 'var(--font-size-xl)',
        fontWeight: 700,
        marginTop: 'var(--spacing-xl)',
        marginBottom: 'var(--spacing-sm)'
    },
    loadingDesc: {
        fontSize: 'var(--font-size-base)',
        color: 'var(--color-text-secondary)',
        margin: 0
    },
    progressContainer: {
        width: '100%',
        maxWidth: '400px'
    },
    progressBar: {
        width: '100%',
        height: '8px',
        background: 'var(--color-bg-tertiary)',
        borderRadius: 'var(--radius-full)',
        overflow: 'hidden',
        marginBottom: 'var(--spacing-xl)'
    },
    progressFill: {
        width: '70%',
        height: '100%',
        background: 'var(--gradient-primary)',
        borderRadius: 'var(--radius-full)'
    },
    errorCard: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--spacing-3xl)',
        textAlign: 'center',
        minHeight: '400px'
    },
    errorIcon: {
        fontSize: '4rem',
        marginBottom: 'var(--spacing-lg)'
    },
    errorTitle: {
        fontSize: 'var(--font-size-2xl)',
        fontWeight: 700,
        color: 'var(--color-error)',
        marginBottom: 'var(--spacing-md)'
    },
    errorDesc: {
        fontSize: 'var(--font-size-base)',
        color: 'var(--color-text-secondary)',
        marginBottom: 'var(--spacing-xl)',
        maxWidth: '400px'
    }
};

export default VideoPreview;
