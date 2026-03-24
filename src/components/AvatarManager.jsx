import React, { useState } from 'react';

const AvatarManager = ({ onAvatarSelect }) => {
    const [avatars, setAvatars] = useState([
        { id: 1, name: 'Avatar 1', url: 'https://via.placeholder.com/150', selected: true },
        { id: 2, name: 'Avatar 2', url: 'https://via.placeholder.com/150', selected: false }
    ]);
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        const files = Array.from(e.dataTransfer.files);
        handleFiles(files);
    };

    const handleFileSelect = (e) => {
        const files = Array.from(e.target.files);
        handleFiles(files);
    };

    const handleFiles = (files) => {
        files.forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const newAvatar = {
                        id: Date.now(),
                        name: file.name,
                        url: e.target.result,
                        selected: false
                    };
                    setAvatars(prev => [...prev, newAvatar]);
                };
                reader.readAsDataURL(file);
            }
        });
    };

    const handleSelectAvatar = (id) => {
        setAvatars(prev => prev.map(avatar => ({
            ...avatar,
            selected: avatar.id === id
        })));

        const selectedAvatar = avatars.find(a => a.id === id);
        if (onAvatarSelect && selectedAvatar) {
            onAvatarSelect(selectedAvatar);
        }
    };

    const handleDeleteAvatar = (id) => {
        setAvatars(prev => prev.filter(avatar => avatar.id !== id));
    };

    return (
        <div className="card">
            <h2 style={styles.sectionTitle}>
                <span style={styles.titleIcon}>👤</span>
                Avatar Manager
            </h2>

            {/* Upload Area */}
            <div
                style={{
                    ...styles.uploadArea,
                    ...(isDragging ? styles.uploadAreaDragging : {})
                }}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <div style={styles.uploadContent}>
                    <div style={styles.uploadIcon}>📁</div>
                    <h3 style={styles.uploadTitle}>Upload Avatar</h3>
                    <p style={styles.uploadDesc}>
                        Drag and drop your avatar image here, or click to browse
                    </p>
                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileSelect}
                        style={styles.fileInput}
                        id="avatar-upload"
                    />
                    <label htmlFor="avatar-upload" className="btn btn-secondary">
                        <span>📤</span>
                        Choose Files
                    </label>
                </div>
            </div>

            {/* Avatar Gallery */}
            <div style={styles.gallerySection}>
                <h3 style={styles.galleryTitle}>Your Avatars ({avatars.length})</h3>
                <div className="grid grid-3">
                    {avatars.map(avatar => (
                        <div
                            key={avatar.id}
                            style={{
                                ...styles.avatarCard,
                                ...(avatar.selected ? styles.avatarCardSelected : {})
                            }}
                            onClick={() => handleSelectAvatar(avatar.id)}
                        >
                            <div style={styles.avatarImageWrapper}>
                                <img
                                    src={avatar.url}
                                    alt={avatar.name}
                                    style={styles.avatarImage}
                                />
                                {avatar.selected && (
                                    <div style={styles.selectedBadge}>
                                        <span>✓</span>
                                    </div>
                                )}
                            </div>
                            <div style={styles.avatarInfo}>
                                <p style={styles.avatarName}>{avatar.name}</p>
                                <button
                                    className="btn btn-sm"
                                    style={styles.deleteButton}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDeleteAvatar(avatar.id);
                                    }}
                                >
                                    🗑️ Delete
                                </button>
                            </div>
                        </div>
                    ))}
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
    uploadArea: {
        border: '2px dashed rgba(255, 255, 255, 0.2)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--spacing-2xl)',
        textAlign: 'center',
        transition: 'all var(--transition-base)',
        marginBottom: 'var(--spacing-xl)',
        background: 'rgba(26, 26, 36, 0.3)'
    },
    uploadAreaDragging: {
        borderColor: 'var(--color-purple-500)',
        background: 'rgba(168, 85, 247, 0.1)',
        transform: 'scale(1.02)'
    },
    uploadContent: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--spacing-md)'
    },
    uploadIcon: {
        fontSize: '3rem',
        opacity: 0.6
    },
    uploadTitle: {
        fontSize: 'var(--font-size-xl)',
        fontWeight: 600,
        margin: 0
    },
    uploadDesc: {
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-secondary)',
        margin: 0
    },
    fileInput: {
        display: 'none'
    },
    gallerySection: {
        marginTop: 'var(--spacing-xl)'
    },
    galleryTitle: {
        fontSize: 'var(--font-size-lg)',
        fontWeight: 600,
        marginBottom: 'var(--spacing-lg)',
        color: 'var(--color-text-secondary)'
    },
    avatarCard: {
        background: 'var(--color-bg-secondary)',
        border: '2px solid rgba(255, 255, 255, 0.1)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--spacing-md)',
        cursor: 'pointer',
        transition: 'all var(--transition-base)'
    },
    avatarCardSelected: {
        borderColor: 'var(--color-purple-500)',
        boxShadow: '0 0 20px rgba(168, 85, 247, 0.3)'
    },
    avatarImageWrapper: {
        position: 'relative',
        width: '100%',
        paddingBottom: '100%',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        marginBottom: 'var(--spacing-md)'
    },
    avatarImage: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover'
    },
    selectedBadge: {
        position: 'absolute',
        top: 'var(--spacing-sm)',
        right: 'var(--spacing-sm)',
        background: 'var(--color-success)',
        color: 'white',
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 'var(--font-size-lg)',
        fontWeight: 700,
        boxShadow: 'var(--shadow-md)'
    },
    avatarInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-sm)'
    },
    avatarName: {
        fontSize: 'var(--font-size-sm)',
        fontWeight: 600,
        color: 'var(--color-text-primary)',
        margin: 0,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
    },
    deleteButton: {
        background: 'rgba(239, 68, 68, 0.1)',
        color: 'var(--color-error)',
        border: '1px solid var(--color-error)'
    }
};

export default AvatarManager;
