// ========================================
// FACEBOOK GRAPH API CONFIGURATION
// ========================================
// Replace these values with your own from Facebook Developers
// https://developers.facebook.com/apps

const CONFIG = {
    APP_ID: '1855700001982829',
    APP_SECRET: '5b0b8b54e48a14b17344fbe6b38fd3ac', // Never expose in production!
    REDIRECT_URI: 'https://nonsatirizing-streaklike-eve.ngrok-free.dev/facebook-graph-api/', // Ngrok HTTPS URL
    AUTH_URL: 'https://www.facebook.com/v18.0/dialog/oauth',
    API_BASE_URL: 'https://graph.facebook.com/v18.0',
    API_VERSION: 'v18.0'
};

// ========================================
// SCOPES - What permissions we're requesting
// ========================================
const SCOPES = [
    'public_profile',
    'email'
];
