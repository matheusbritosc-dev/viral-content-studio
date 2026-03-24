import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
let genAI = null;

const initializeGemini = () => {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    if (!apiKey) {
        console.warn('Gemini API key not found. Please add VITE_GEMINI_API_KEY to your .env file.');
        return null;
    }

    if (!genAI) {
        genAI = new GoogleGenerativeAI(apiKey);
    }

    return genAI;
};

/**
 * Enhance a user's prompt using Gemini AI
 * @param {string} userPrompt - The original user prompt
 * @returns {Promise<string>} - Enhanced prompt optimized for video generation
 */
export const enhancePrompt = async (userPrompt) => {
    try {
        const ai = initializeGemini();

        if (!ai) {
            // Return original prompt if API is not configured
            return userPrompt + ' (AI enhancement unavailable - please configure API key)';
        }

        const model = ai.getGenerativeModel({ model: 'gemini-pro' });

        const enhancementPrompt = `You are an expert at writing prompts for AI video generation models. 
    
Take this user's video idea and enhance it to create a more detailed, visually compelling prompt that will generate better results. Include:
- Specific visual details (lighting, colors, composition)
- Camera angles and movements
- Mood and atmosphere
- Professional cinematography terms
- Style references

Keep the enhanced prompt concise (max 2-3 sentences) but vivid.

User's original idea: "${userPrompt}"

Enhanced prompt:`;

        const result = await model.generateContent(enhancementPrompt);
        const response = await result.response;
        const enhancedText = response.text();

        return enhancedText.trim();
    } catch (error) {
        console.error('Error enhancing prompt with Gemini:', error);

        // Fallback: Add basic enhancements manually
        return `${userPrompt} with cinematic lighting, vibrant colors, professional composition, and smooth camera movement`;
    }
};

/**
 * Get content suggestions based on trending topics
 * @param {string} platform - Target platform (tiktok, reels, shorts)
 * @returns {Promise<Array>} - Array of content suggestions
 */
export const getContentSuggestions = async (platform = 'tiktok') => {
    try {
        const ai = initializeGemini();

        if (!ai) {
            return getFallbackSuggestions(platform);
        }

        const model = ai.getGenerativeModel({ model: 'gemini-pro' });

        const suggestionPrompt = `Generate 5 trending video content ideas for ${platform} that are likely to go viral. 
    For each idea, provide:
    1. A catchy title
    2. A brief description (1 sentence)
    3. Key visual elements
    
    Format as JSON array.`;

        const result = await model.generateContent(suggestionPrompt);
        const response = await result.response;
        const suggestionsText = response.text();

        // Try to parse JSON, fallback if it fails
        try {
            return JSON.parse(suggestionsText);
        } catch {
            return getFallbackSuggestions(platform);
        }
    } catch (error) {
        console.error('Error getting content suggestions:', error);
        return getFallbackSuggestions(platform);
    }
};

/**
 * Fallback suggestions when API is unavailable
 */
const getFallbackSuggestions = (platform) => {
    const suggestions = {
        tiktok: [
            {
                title: 'Day in the Life',
                description: 'Showcase a day in your unique lifestyle or profession',
                visualElements: 'Fast-paced cuts, trending music, text overlays'
            },
            {
                title: 'Before & After Transformation',
                description: 'Dramatic transformation reveal with smooth transition',
                visualElements: 'Split screen, dramatic reveal, upbeat music'
            },
            {
                title: 'Tutorial or Life Hack',
                description: 'Quick, valuable tip that solves a common problem',
                visualElements: 'Close-up shots, step-by-step visuals, clear text'
            }
        ],
        reels: [
            {
                title: 'Behind the Scenes',
                description: 'Show the process behind creating something beautiful',
                visualElements: 'Time-lapse, multiple angles, aesthetic framing'
            },
            {
                title: 'Trending Audio Challenge',
                description: 'Creative take on a trending sound or challenge',
                visualElements: 'Synced to beat, creative interpretation, good lighting'
            }
        ],
        shorts: [
            {
                title: 'Quick Facts or Tips',
                description: 'Rapid-fire interesting facts on a popular topic',
                visualElements: 'Dynamic text, engaging visuals, upbeat pacing'
            },
            {
                title: 'Reaction or Commentary',
                description: 'Your unique take on trending topics or events',
                visualElements: 'Good framing, expressive delivery, personality'
            }
        ]
    };

    return suggestions[platform] || suggestions.tiktok;
};

export default {
    enhancePrompt,
    getContentSuggestions
};
