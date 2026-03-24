/**
 * Avatar Management Service
 * Handles avatar upload, storage, and retrieval
 */

const STORAGE_KEY = 'viral_studio_avatars';

/**
 * Save avatar to local storage
 * @param {Object} avatar - Avatar data
 * @returns {Promise<Object>} - Saved avatar with ID
 */
export const saveAvatar = async (avatar) => {
    try {
        const avatars = getAvatars();
        const newAvatar = {
            ...avatar,
            id: avatar.id || Date.now(),
            createdAt: new Date().toISOString()
        };

        avatars.push(newAvatar);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(avatars));

        return newAvatar;
    } catch (error) {
        console.error('Error saving avatar:', error);
        throw new Error('Failed to save avatar');
    }
};

/**
 * Get all avatars from storage
 * @returns {Array} - Array of avatar objects
 */
export const getAvatars = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Error retrieving avatars:', error);
        return [];
    }
};

/**
 * Get a specific avatar by ID
 * @param {number} id - Avatar ID
 * @returns {Object|null} - Avatar object or null
 */
export const getAvatarById = (id) => {
    const avatars = getAvatars();
    return avatars.find(avatar => avatar.id === id) || null;
};

/**
 * Delete an avatar
 * @param {number} id - Avatar ID to delete
 * @returns {Promise<boolean>} - Success status
 */
export const deleteAvatar = async (id) => {
    try {
        const avatars = getAvatars();
        const filtered = avatars.filter(avatar => avatar.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
        return true;
    } catch (error) {
        console.error('Error deleting avatar:', error);
        return false;
    }
};

/**
 * Update avatar data
 * @param {number} id - Avatar ID
 * @param {Object} updates - Updates to apply
 * @returns {Promise<Object|null>} - Updated avatar or null
 */
export const updateAvatar = async (id, updates) => {
    try {
        const avatars = getAvatars();
        const index = avatars.findIndex(avatar => avatar.id === id);

        if (index === -1) return null;

        avatars[index] = {
            ...avatars[index],
            ...updates,
            updatedAt: new Date().toISOString()
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(avatars));
        return avatars[index];
    } catch (error) {
        console.error('Error updating avatar:', error);
        return null;
    }
};

/**
 * Validate avatar file
 * @param {File} file - File to validate
 * @returns {Object} - Validation result
 */
export const validateAvatarFile = (file) => {
    const errors = [];
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

    if (!file) {
        errors.push('No file provided');
        return { isValid: false, errors };
    }

    if (!allowedTypes.includes(file.type)) {
        errors.push('File must be an image (JPEG, PNG, WebP, or GIF)');
    }

    if (file.size > maxSize) {
        errors.push('File size must be less than 10MB');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
};

/**
 * Process avatar image
 * @param {File} file - Image file to process
 * @returns {Promise<Object>} - Processed avatar data
 */
export const processAvatarImage = (file) => {
    return new Promise((resolve, reject) => {
        const validation = validateAvatarFile(file);

        if (!validation.isValid) {
            reject(new Error(validation.errors.join(', ')));
            return;
        }

        const reader = new FileReader();

        reader.onload = (e) => {
            // Create thumbnail
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');

                // Resize to thumbnail (max 400x400)
                const maxSize = 400;
                let width = img.width;
                let height = img.height;

                if (width > height) {
                    if (width > maxSize) {
                        height *= maxSize / width;
                        width = maxSize;
                    }
                } else {
                    if (height > maxSize) {
                        width *= maxSize / height;
                        height = maxSize;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                ctx.drawImage(img, 0, 0, width, height);

                const thumbnailUrl = canvas.toDataURL('image/jpeg', 0.8);

                resolve({
                    name: file.name,
                    url: e.target.result,
                    thumbnailUrl,
                    size: file.size,
                    type: file.type,
                    width: img.width,
                    height: img.height
                });
            };

            img.onerror = () => {
                reject(new Error('Failed to process image'));
            };

            img.src = e.target.result;
        };

        reader.onerror = () => {
            reject(new Error('Failed to read file'));
        };

        reader.readAsDataURL(file);
    });
};

/**
 * Clear all avatars (for testing/reset)
 * @returns {Promise<boolean>} - Success status
 */
export const clearAllAvatars = async () => {
    try {
        localStorage.removeItem(STORAGE_KEY);
        return true;
    } catch (error) {
        console.error('Error clearing avatars:', error);
        return false;
    }
};

export default {
    saveAvatar,
    getAvatars,
    getAvatarById,
    deleteAvatar,
    updateAvatar,
    validateAvatarFile,
    processAvatarImage,
    clearAllAvatars
};
