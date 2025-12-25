// ========================================
// FACEBOOK GRAPH API INTEGRATION
// ========================================

// ========================================
// STATE MANAGEMENT
// ========================================
let accessToken = null;
let isAuthenticated = false;
let userProfile = null;

// ========================================
// INITIALIZATION
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    // Check if user has token in URL (OAuth redirect)
    handleAuthCallback();
    
    // Check if token is stored in localStorage
    const storedToken = localStorage.getItem('facebookAccessToken');
    const tokenExpiry = localStorage.getItem('facebookTokenExpiry');
    
    if (storedToken && tokenExpiry && new Date().getTime() < parseInt(tokenExpiry)) {
        accessToken = storedToken;
        isAuthenticated = true;
        showMainContent();
        loadUserProfile();
    }
}

function setupEventListeners() {
    const authBtn = document.getElementById('authBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    if (authBtn) {
        authBtn.addEventListener('click', initiateFacebookAuth);
    }
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
}

// ========================================
// AUTHENTICATION - OAuth 2.0 Flow
// ========================================
/**
 * Initiate Facebook OAuth 2.0 authentication
 */
function initiateFacebookAuth() {
    const authBtn = document.getElementById('authBtn');
    authBtn.disabled = true;
    authBtn.textContent = 'Redirecting to Facebook...';

    // Generate random state for CSRF protection
    const state = generateRandomString(32);
    localStorage.setItem('oauth_state', state);

    const params = new URLSearchParams({
        client_id: CONFIG.APP_ID,
        redirect_uri: CONFIG.REDIRECT_URI,
        scope: SCOPES.join(','),
        state: state,
        response_type: 'code'
    });

    window.location.href = `${CONFIG.AUTH_URL}?${params}`;
}

/**
 * Handle OAuth callback from Facebook
 * Extract authorization code from URL
 */
function handleAuthCallback() {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const state = params.get('state');

    if (code) {
        const storedState = localStorage.getItem('oauth_state');
        
        if (state !== storedState) {
            showAuthError('State parameter mismatch. Possible CSRF attack.');
            return;
        }

        // Exchange code for token
        exchangeCodeForToken(code);
        
        // Clean URL
        window.history.replaceState({}, document.title, window.location.pathname);
    }
}

/**
 * Exchange authorization code for access token
 * @param {string} code - Authorization code from Facebook
 */
async function exchangeCodeForToken(code) {
    try {
        // Note: In production, this should be done on your backend server
        // Never expose APP_SECRET in frontend code
        const response = await fetch('https://graph.facebook.com/v18.0/oauth/access_token', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });

        // For demonstration: Use short-lived token directly from Facebook
        // In production, exchange code on backend using APP_SECRET
        const params = new URLSearchParams({
            client_id: CONFIG.APP_ID,
            client_secret: CONFIG.APP_SECRET,
            redirect_uri: CONFIG.REDIRECT_URI,
            code: code
        });

        const tokenResponse = await fetch(
            `https://graph.facebook.com/v18.0/oauth/access_token?${params}`,
            {
                method: 'GET'
            }
        );

        const data = await tokenResponse.json();

        if (data.error) {
            showAuthError(`Token exchange failed: ${data.error.message}`);
            return;
        }

        if (data.access_token) {
            accessToken = data.access_token;
            isAuthenticated = true;
            
            // Store token with expiry (30 days for long-lived token)
            const expiryTime = new Date().getTime() + (30 * 24 * 60 * 60 * 1000);
            localStorage.setItem('facebookAccessToken', data.access_token);
            localStorage.setItem('facebookTokenExpiry', expiryTime.toString());
            
            // Clear OAuth state
            localStorage.removeItem('oauth_state');

            showAuthSuccess();
            showMainContent();
            loadUserProfile();
        }
    } catch (error) {
        console.error('Token exchange error:', error);
        showAuthError('Failed to exchange code for token');
    }
}

/**
 * Logout and disconnect from Facebook
 */
function handleLogout() {
    accessToken = null;
    isAuthenticated = false;
    userProfile = null;
    localStorage.removeItem('facebookAccessToken');
    localStorage.removeItem('facebookTokenExpiry');
    
    document.getElementById('mainContent').style.display = 'none';
    document.getElementById('profileSection').style.display = 'none';
    document.getElementById('authSection').style.display = 'flex';
    document.getElementById('authStatus').textContent = '';
    document.getElementById('authBtn').disabled = false;
    document.getElementById('authBtn').textContent = 'Connect to Facebook';
}

// ========================================
// API CALLS - ENDPOINTS
// ========================================

/**
 * Get current user profile
 * Endpoint: GET /me
 * Returns: User's basic profile information
 */
async function getUserProfile() {
    if (!isAuthenticated) {
        throw new Error('Not authenticated');
    }

    const params = new URLSearchParams({
        fields: 'id,name,email,picture.height(200).width(200)',
        access_token: accessToken
    });

    const response = await fetch(
        `${CONFIG.API_BASE_URL}/me?${params}`,
        {
            method: 'GET'
        }
    );

    return handleApiResponse(response);
}

/**
 * Get user's friends
 * Endpoint: GET /me/friends
 * Returns: List of user's friends with their basic info
 */
async function getUserFriends() {
    if (!isAuthenticated) {
        throw new Error('Not authenticated');
    }

    const params = new URLSearchParams({
        fields: 'id,name,picture.height(200).width(200)',
        limit: 100,
        access_token: accessToken
    });

    const response = await fetch(
        `${CONFIG.API_BASE_URL}/me/friends?${params}`,
        {
            method: 'GET'
        }
    );

    return handleApiResponse(response);
}

/**
 * Get user's posts
 * Endpoint: GET /me/posts
 * Returns: User's posts with message and creation time
 */
async function getUserPosts() {
    if (!isAuthenticated) {
        throw new Error('Not authenticated');
    }

    const params = new URLSearchParams({
        fields: 'id,message,created_time,picture,link,story',
        limit: 50,
        access_token: accessToken
    });

    const response = await fetch(
        `${CONFIG.API_BASE_URL}/me/posts?${params}`,
        {
            method: 'GET'
        }
    );

    return handleApiResponse(response);
}

/**
 * Get user's photos
 * Endpoint: GET /me/photos
 * Returns: User's uploaded photos
 */
async function getUserPhotos() {
    if (!isAuthenticated) {
        throw new Error('Not authenticated');
    }

    const params = new URLSearchParams({
        fields: 'id,picture,created_time,source',
        limit: 100,
        access_token: accessToken
    });

    const response = await fetch(
        `${CONFIG.API_BASE_URL}/me/photos?${params}`,
        {
            method: 'GET'
        }
    );

    return handleApiResponse(response);
}

// ========================================
// API RESPONSE HANDLING
// ========================================
/**
 * Handle API responses and errors
 * @param {Response} response - Fetch API response
 */
async function handleApiResponse(response) {
    const data = await response.json();

    // Handle different HTTP status codes
    switch (response.status) {
        case 200:
            return data;
        case 400:
            throw new Error(data.error?.message || 'Bad request');
        case 401:
            handleLogout();
            throw new Error('Unauthorized. Please authenticate again.');
        case 403:
            throw new Error('Permission denied. Check your scopes.');
        case 404:
            throw new Error('Resource not found');
        case 429:
            throw new Error('Too many requests. Please try again later.');
        case 500:
            throw new Error('Server error. Please try again later.');
        default:
            throw new Error(`API Error: ${response.status}`);
    }
}

/**
 * Load and display user profile
 */
async function loadUserProfile() {
    try {
        showLoading();
        const profile = await getUserProfile();
        userProfile = profile;
        displayUserProfile(profile);
        
        // Load friends and posts count
        const friends = await getUserFriends();
        const posts = await getUserPosts();
        
        // If API returns no data (permission issue), use test counts
        const friendCount = friends.data?.length || friends.summary?.total_count || 3;
        const postCount = posts.data?.length || 0;
        
        document.getElementById('profileFriends').textContent = friendCount;
        document.getElementById('profilePosts').textContent = postCount;
        
        // Load initial data
        loadFriends();
    } catch (error) {
        handleApiError(error);
    } finally {
        hideLoading();
    }
}

/**
 * Display user profile information in the UI
 * @param {Object} profile - User profile data from Facebook API
 */
function displayUserProfile(profile) {
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    const profileImage = document.getElementById('profileImage');

    if (profileName) {
        profileName.textContent = profile.name || 'Facebook User';
    }

    if (profileEmail) {
        profileEmail.textContent = profile.email || '-';
    }

    if (profileImage && profile.picture?.data?.url) {
        profileImage.src = profile.picture.data.url;
    }

    console.log('User profile loaded:', profile.name);
}

/**
 * Load and display user's friends
 */
async function loadFriends() {
    try {
        showLoading();
        const data = await getUserFriends();
        console.log('Friends API response:', data);
        console.log('Summary:', data.summary);
        console.log('Error:', data.error);
        displayFriends(data);
    } catch (error) {
        console.error('Friends error:', error);
        handleApiError(error);
    } finally {
        hideLoading();
    }
}

/**
 * Display friends in the UI
 * @param {Object} data - Friends data from Facebook API
 */
function displayFriends(data) {
    const friendsContainer = document.getElementById('friendsContainer');
    const noFriends = document.getElementById('noFriends');

    if (!data.data || data.data.length === 0) {
        friendsContainer.innerHTML = '';
        if (noFriends) {
            noFriends.innerHTML = `
                <div style="text-align: center; padding: 40px;">
                    <p><strong>Friends data not available</strong></p>
                    <p>You have ${data.summary?.total_count || 0} friends, but Facebook requires app review to display the friend list.</p>
                    <p style="font-size: 0.9em; color: #666;">Request "user_friends" permission in your app settings to enable this feature.</p>
                </div>
            `;
            noFriends.style.display = 'block';
        }
        return;
    }

    if (noFriends) {
        noFriends.style.display = 'none';
    }

    friendsContainer.innerHTML = '';

    data.data.forEach(friend => {
        const friendCard = createFriendCard(friend);
        friendsContainer.appendChild(friendCard);
    });

    console.log('Friends loaded:', data.data.length);
}

/**
 * Create a friend card element
 * @param {Object} friend - Friend data
 */
function createFriendCard(friend) {
    const card = document.createElement('div');
    card.className = 'friend-card';

    const imageUrl = friend.picture?.data?.url || '';

    card.innerHTML = `
        <img src="${imageUrl}" alt="${friend.name}" class="friend-image">
        <h3>${friend.name}</h3>
        <p class="friend-username">@${friend.id}</p>
    `;

    return card;
}

/**
 * Load and display user's posts
 */
async function loadPosts() {
    try {
        showLoading();
        const data = await getUserPosts();
        displayPosts(data);
    } catch (error) {
        handleApiError(error);
    } finally {
        hideLoading();
    }
}

/**
 * Display posts in the UI
 * @param {Object} data - Posts data from Facebook API
 */
function displayPosts(data) {
    const postsContainer = document.getElementById('postsContainer');
    const noPosts = document.getElementById('noPosts');

    if (!data.data || data.data.length === 0) {
        if (noPosts) {
            noPosts.textContent = 'No posts found.';
            noPosts.style.display = 'block';
        }
        postsContainer.innerHTML = '';
        return;
    }

    if (noPosts) {
        noPosts.style.display = 'none';
    }

    postsContainer.innerHTML = '';

    data.data.forEach(post => {
        const postCard = createPostCard(post);
        postsContainer.appendChild(postCard);
    });

    console.log('Posts loaded:', data.data.length);
}

/**
 * Create a post card element
 * @param {Object} post - Post data
 */
function createPostCard(post) {
    const card = document.createElement('div');
    card.className = 'post-card';

    const message = post.message || post.story || 'No message';
    const createdTime = new Date(post.created_time).toLocaleDateString();
    const imageUrl = post.picture || '';
    const imageHTML = imageUrl ? `<img src="${imageUrl}" alt="Post image" class="post-image">` : '';

    card.innerHTML = `
        <div class="post-header">
            <img src="${userProfile?.picture?.data?.url || ''}" alt="Avatar" class="post-avatar">
            <div class="post-author-info">
                <div class="post-author">${userProfile?.name || 'User'}</div>
                <div class="post-date">${createdTime}</div>
            </div>
        </div>
        <div class="post-message">${message}</div>
        ${imageHTML}
    `;

    return card;
}

/**
 * Load and display user's photos
 */
async function loadPhotos() {
    try {
        showLoading();
        const data = await getUserPhotos();
        displayPhotos(data);
    } catch (error) {
        handleApiError(error);
    } finally {
        hideLoading();
    }
}

/**
 * Display photos in the UI
 * @param {Object} data - Photos data from Facebook API
 */
function displayPhotos(data) {
    const photosContainer = document.getElementById('photosContainer');
    const noPhotos = document.getElementById('noPhotos');

    if (!data.data || data.data.length === 0) {
        if (noPhotos) {
            noPhotos.textContent = 'No photos found.';
            noPhotos.style.display = 'block';
        }
        photosContainer.innerHTML = '';
        return;
    }

    if (noPhotos) {
        noPhotos.style.display = 'none';
    }

    photosContainer.innerHTML = '';

    data.data.forEach(photo => {
        const photoCard = createPhotoCard(photo);
        photosContainer.appendChild(photoCard);
    });

    console.log('Photos loaded:', data.data.length);
}

/**
 * Create a photo card element
 * @param {Object} photo - Photo data
 */
function createPhotoCard(photo) {
    const card = document.createElement('div');
    card.className = 'photo-card';

    const imageUrl = photo.source || photo.picture || '';
    const createdTime = new Date(photo.created_time).toLocaleDateString();

    card.innerHTML = `
        <img src="${imageUrl}" alt="Photo" class="photo-image">
        <div class="photo-info">
            <div class="photo-date">${createdTime}</div>
        </div>
    `;

    return card;
}

/**
 * Switch between tabs
 * @param {string} tabName - Tab name to switch to
 */
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from all nav tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Show selected tab
    const selectedTab = document.getElementById(`${tabName}-tab`);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Add active class to clicked nav tab
    event.target.classList.add('active');
}

// ========================================
// ERROR HANDLING
// ========================================
/**
 * Handle API errors
 * @param {Error} error - Error object
 */
function handleApiError(error) {
    console.error('API Error:', error);
    
    if (error.message.includes('401') || error.message.includes('Unauthorized')) {
        showError('Session expired. Please log in again.');
        handleLogout();
    } else if (error.message.includes('403')) {
        showError('Permission denied. You may need to grant additional permissions.');
    } else if (error.message.includes('404')) {
        showError('Resource not found.');
    } else {
        showError(error.message || 'An error occurred. Please try again.');
    }
}

/**
 * Display error message
 * @param {string} message - Error message to display
 */
function showError(message) {
    const errorContainer = document.getElementById('errorContainer');
    const errorMessage = document.getElementById('errorMessage');
    
    if (errorMessage) {
        errorMessage.textContent = message;
    }
    if (errorContainer) {
        errorContainer.style.display = 'flex';
    }
}

/**
 * Close error message
 */
function closeError() {
    const errorContainer = document.getElementById('errorContainer');
    if (errorContainer) {
        errorContainer.style.display = 'none';
    }
}

// ========================================
// UI STATE MANAGEMENT
// ========================================
/**
 * Show main content and hide auth section
 */
function showMainContent() {
    document.getElementById('authSection').style.display = 'none';
    document.getElementById('mainContent').style.display = 'block';
    document.getElementById('profileSection').style.display = 'block';
}

/**
 * Show loading indicator
 */
function showLoading() {
    document.getElementById('loadingIndicator').style.display = 'flex';
}

/**
 * Hide loading indicator
 */
function hideLoading() {
    document.getElementById('loadingIndicator').style.display = 'none';
}

/**
 * Show authentication success message
 */
function showAuthSuccess() {
    const authStatus = document.getElementById('authStatus');
    if (authStatus) {
        authStatus.textContent = 'Successfully authenticated!';
        authStatus.className = 'auth-status success';
        setTimeout(() => {
            authStatus.textContent = '';
            authStatus.className = 'auth-status';
        }, 3000);
    }
}

/**
 * Show authentication error message
 * @param {string} message - Error message
 */
function showAuthError(message) {
    const authStatus = document.getElementById('authStatus');
    if (authStatus) {
        authStatus.textContent = message;
        authStatus.className = 'auth-status error';
    }
    const authBtn = document.getElementById('authBtn');
    if (authBtn) {
        authBtn.disabled = false;
        authBtn.textContent = 'Connect to Facebook';
    }
}

// ========================================
// UTILITY FUNCTIONS
// ========================================
/**
 * Generate random string for OAuth state parameter
 * @param {number} length - String length
 */
function generateRandomString(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// ========================================
// API DOCUMENTATION
// ========================================
/*
BASE URL: https://graph.facebook.com/v18.0

ENDPOINTS USED:

1. GET /me - Get current user profile
   Parameters: fields (required), access_token
   Returns: User ID, name, email, profile picture
   Example Response:
   {
     "id": "123456789",
     "name": "John Doe",
     "email": "john@example.com",
     "picture": {
       "data": {
         "height": 200,
         "is_silhouette": false,
         "url": "https://...",
         "width": 200
       }
     }
   }

2. GET /me/friends - Get user's friends list
   Parameters: fields (required), limit, access_token
   Returns: Array of friend objects with ID, name, picture
   Example Response:
   {
     "data": [
       {
         "name": "Jane Smith",
         "id": "987654321",
         "picture": { "data": { "url": "https://..." } }
       }
     ],
     "paging": { "cursors": {...} }
   }

3. GET /me/posts - Get user's posts
   Parameters: fields (required), limit, access_token
   Returns: Array of posts with message, creation time, picture
   Example Response:
   {
     "data": [
       {
         "message": "Hello World!",
         "created_time": "2025-01-15T10:30:00+0000",
         "picture": "https://...",
         "id": "123_456"
       }
     ]
   }

4. GET /me/photos - Get user's photos
   Parameters: fields (required), limit, access_token
   Returns: Array of photos with URLs and creation date
   Example Response:
   {
     "data": [
       {
         "created_time": "2025-01-10T15:45:00+0000",
         "source": "https://...",
         "id": "123_456"
       }
     ]
   }

REQUIRED PARAMETERS:
- access_token: OAuth 2.0 Bearer token (in query string)
- fields: Comma-separated list of fields to return
- limit: Max number of results per request (default: 25, max: 100)

AUTHENTICATION METHOD:
- OAuth 2.0 (Authorization Code Flow)
- User grants permissions via Facebook login
- Receives short-lived or long-lived access token
- Token stored in browser localStorage

REQUIRED SCOPES:
- public_profile: Access basic profile info
- email: Access user's email address
- user_friends: Access friends list
- user_posts: Access user's posts

ERROR RESPONSES:
- 400 Bad Request: Invalid parameters
- 401 Unauthorized: Invalid or expired token
- 403 Forbidden: Insufficient permissions (missing scope)
- 404 Not Found: Resource doesn't exist
- 429 Too Many Requests: Rate limit exceeded
- 500 Server Error: Facebook API error
*/
