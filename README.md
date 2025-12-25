# Facebook Graph API Integration Project

## 📋 Project Overview
This project demonstrates a complete **Facebook Graph API integration** using **OAuth 2.0 authentication**. Users can view their profile, friends, posts, and photos through an interactive web application.

---

## 🎯 HOW TO CREATE A FACEBOOK DEVELOPER APP

### Step 1: Access Facebook Developers Dashboard

**Option A: Direct URL (Easiest)**
1. Go to: **https://developers.facebook.com/apps/**
2. You will be asked to log in if you're not already
3. Sign in with your Facebook account
4. You should now see "My Apps" dashboard

**Option B: Through Main Site**
1. Visit **https://developers.facebook.com**
2. Look at the **top right** - you'll see either:
   - A blue **"Get Started"** button → click it
   - Your **profile picture** → you're already logged in
3. If you see "Get Started", click it and sign in
4. After login, click **"My Apps"** in top navigation

**Don't have a Facebook account?**
1. Go to **https://www.facebook.com**
2. Click **"Create New Facebook Account"**
3. Fill in your details
4. Once created, return to developers.facebook.com

---

### Step 2: Create a New App

1. On the **My Apps** page, click the **blue "Create App"** button (top right area)
2. Select **"Consumer"** as the app type (for this project)
3. Click **"Next"**

**Fill in the form:**
- **App Name:** `Facebook Graph API Explorer` (or your preferred name)
- **App Contact Email:** Your email address
- **App Purpose:** Select "Other" or relevant category
- **App Description:** `A web app to explore Facebook Graph API endpoints`

4. Click **"Create App"**

---

### Step 3: Complete Security Check

- Facebook may ask you to complete a **security verification**
- Verify via email or phone (follow the prompts)
- Once verified, return to your app dashboard

---

### Step 4: Get Your App ID

1. Go to **Settings → Basic**
2. You'll see your **App ID** (copy and save this)
3. Your **App Secret** is also visible (⚠️ **NEVER share this**)

**Example:**
```
App ID: 987654321098765
App Secret: a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
```

---

### Step 5: Set Up OAuth Redirect URI

1. Go to **Settings → Basic** (if not already there)
2. Scroll down to **App Domains**
3. Add domain: `127.0.0.1` (for local testing)

**For Production:**
- Add your actual domain (e.g., `myapp.com`)

---

### Step 6: Add Facebook Login Product

1. Click **"+ Add Product"** button
2. Search for **"Facebook Login"**
3. Click **"Set Up"**
4. Select **"Web"** as your platform
5. Choose **"No, I will set up my own solution"** (we're using custom auth)
6. Click **"Save"**

---

### Step 7: Configure Redirect URI in Login Settings

1. Go to **Products → Facebook Login → Settings**
2. Under **Valid OAuth Redirect URIs**, add:

```
http://127.0.0.1:5500/facebook-graph-api/
```

**For Production:**
```
https://yourdomain.com/facebook-graph-api/
```

3. Click **"Save Changes"**

---

### Step 8: Business Portfolio (Skip This)

If Facebook asks "Which business portfolio do you want to connect to this app?":

**If "Next" or "Skip" button is grayed out:**
1. Look for a dropdown or selection field that says **"No businesses available"**
2. **Click on that dropdown** to select it
3. Or click on the radio button/checkbox next to "No businesses available"
4. Once you select/click it, the **"Next"** button should become active
5. Then click **"Next"**

**Important:**
- Business portfolios are for business-facing apps only
- For this personal/educational project, you don't need one
- Just select "No businesses available" and proceed

---

### Step 9: Request Permissions (Scopes)

1. Go to **Settings → Basic**
2. Scroll to **App Roles**
3. Go back to **Products → Facebook Login → Settings**
4. Under **App Roles**, ensure you have:
   - ✅ `public_profile`
   - ✅ `email`
   - ✅ `user_friends`
   - ✅ `user_posts`

---

### Step 9: Add Test Users (For Development)

1. Go to **Roles → Test Users**
2. Click **"Create Test User"**
3. Fill in:
   - **Name:** Your test name
   - **Email:** Unique test email
   - **Permissions:** Select all permissions (friends, posts, etc.)
4. Click **"Create Test User"**

This allows you to test without using your personal Facebook account.

---

### Step 10: Update Your config.js

Now update your `config.js` file:

```javascript
const CONFIG = {
    APP_ID: 'YOUR_APP_ID_HERE',           // Paste your App ID here
    APP_SECRET: 'YOUR_APP_SECRET_HERE',   // Paste your App Secret here
    REDIRECT_URI: 'http://127.0.0.1:5500/facebook-graph-api/',
    AUTH_URL: 'https://www.facebook.com/v18.0/dialog/oauth',
    API_BASE_URL: 'https://graph.facebook.com/v18.0',
    API_VERSION: 'v18.0'
};
```

**Example with actual values:**
```javascript
const CONFIG = {
    APP_ID: '987654321098765',
    APP_SECRET: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
    REDIRECT_URI: 'http://127.0.0.1:5500/facebook-graph-api/',
    AUTH_URL: 'https://www.facebook.com/v18.0/dialog/oauth',
    API_BASE_URL: 'https://graph.facebook.com/v18.0',
    API_VERSION: 'v18.0'
};
```

---

### Step 11: Test Your App

1. Open your app in **Live Server**
2. Click **"Connect to Facebook"** button
3. You'll be redirected to Facebook login
4. Log in with your test user account
5. Grant permissions
6. You should see your profile appear!

---

### ⚠️ Important Security Notes

**DO:**
- ✅ Keep App Secret safe (never commit to GitHub)
- ✅ Use HTTPS in production
- ✅ Store tokens with expiry dates
- ✅ Validate state parameter to prevent CSRF
- ✅ Use test users for development

**DON'T:**
- ❌ Commit App Secret to GitHub
- ❌ Share your App ID/Secret with others
- ❌ Use localhost:3000 and localhost:5500 interchangeably
- ❌ Expose access tokens in URLs
- ❌ Make API calls directly from frontend in production

---

### 🔧 Troubleshooting

#### Error: "Invalid OAuth redirect URI"
**Solution:** Make sure your redirect URI in config.js exactly matches what you set in Facebook App settings. Check for:
- Trailing slashes (`/facebook-graph-api/`)
- Port number (`:5500`)
- Protocol (`http://` vs `https://`)

**Example mismatch:**
```
App Setting: http://127.0.0.1:5500/facebook-graph-api/
Config.js:   http://127.0.0.1:3000/facebook-graph-api/  ❌ WRONG!
```

---

#### Error: "App Not Set Up"
**Solution:**
1. Go to your app settings
2. Ensure you've added Facebook Login product
3. Add your domain to App Domains
4. Add redirect URI to Valid OAuth Redirect URIs

---

#### Error: "User Cannot Access This App"
**Solution:**
1. Make sure you're using a test user account
2. Or add yourself as a developer in **Roles → Administrators**
3. Go to **App Roles → Test Users** and create a test account

---

#### "Permissions Not Granted"
**Solution:**
1. During login, Facebook will ask for permissions
2. Make sure you **Accept All** permissions
3. Check that your scopes in `config.js` are correct

---

### � Troubleshooting: "Can't See My Apps"

If you don't see your apps after logging in:

#### **Solution 1: Make sure you're logged into Facebook**
1. Look at the **top right corner** of developers.facebook.com
2. You should see your **profile picture or name**
3. If you see **"Login"** instead, click it and sign in

#### **Solution 2: Click "My Apps" in the top navigation**
1. Look at the **top navigation bar**
2. You should see: **"My Apps"** button (usually second from left)
3. Click it to see your apps list

#### **Solution 3: No apps created yet?**
1. If the list is empty, you haven't created an app
2. Click the **blue "Create App"** button
3. Follow Step 2 above to create your first app

#### **Solution 4: Try refreshing the page**
1. Press **Ctrl+F5** (Windows) or **Cmd+Shift+R** (Mac)
2. This forces a full page reload
3. Check again for "My Apps"

#### **Solution 5: Check if you're in the right place**
- ✅ Correct URL: `https://developers.facebook.com`
- ✅ Correct page: You should see "My Apps" in top navigation
- ✅ Logged in: You should see your profile in top right

#### **Still not working?**
- Try logging out and back in
- Use a different browser
- Check Facebook Developer status: https://status.fb.com
- Clear browser cache and cookies

---

### �📋 Verification Checklist

Before starting development:

- [ ] Facebook Developer account created
- [ ] App created and named
- [ ] App ID copied to config.js
- [ ] App Secret saved (⚠️ don't commit it)
- [ ] Redirect URI added to app settings
- [ ] Redirect URI matches config.js exactly
- [ ] Facebook Login product added
- [ ] Test user created
- [ ] App Status shows green checkmark
- [ ] Can open app in Live Server without errors

---

## 1️⃣ BASE URL

**Main API Root:**
```
https://graph.facebook.com/v18.0
```

**OAuth 2.0 Endpoints:**
- Authorization: `https://www.facebook.com/v18.0/dialog/oauth`
- Token Exchange: `https://graph.facebook.com/v18.0/oauth/access_token`

---

## 2️⃣ ENDPOINTS

### Endpoint 1: Get User Profile
**Endpoint:** `GET /me`

**Purpose:** Retrieve the authenticated user's basic profile information including name, email, and profile picture.

**URL:** `https://graph.facebook.com/v18.0/me`

**Required Fields:**
- `fields` (query): Comma-separated list of fields to return (e.g., `id,name,email,picture`)
- `access_token` (query): OAuth 2.0 access token

**Example Request:**
```
GET https://graph.facebook.com/v18.0/me?fields=id,name,email,picture.height(200).width(200)&access_token=YOUR_ACCESS_TOKEN
```

**Sample Response:**
```json
{
  "id": "123456789",
  "name": "John Doe",
  "email": "john@example.com",
  "picture": {
    "data": {
      "height": 200,
      "is_silhouette": false,
      "url": "https://platform-lookaside.fbsbx.com/...",
      "width": 200
    }
  }
}
```

---

### Endpoint 2: Get User's Friends
**Endpoint:** `GET /me/friends`

**Purpose:** Retrieve a list of the user's friends on Facebook with their basic information.

**URL:** `https://graph.facebook.com/v18.0/me/friends`

**Required Fields:**
- `fields` (query): `id,name,picture.height(200).width(200)`
- `limit` (query): Maximum number of results (1-100)
- `access_token` (query): OAuth 2.0 access token

**Example Request:**
```
GET https://graph.facebook.com/v18.0/me/friends?fields=id,name,picture.height(200).width(200)&limit=100&access_token=YOUR_ACCESS_TOKEN
```

**Sample Response:**
```json
{
  "data": [
    {
      "name": "Jane Smith",
      "id": "987654321",
      "picture": {
        "data": {
          "height": 200,
          "is_silhouette": false,
          "url": "https://platform-lookaside.fbsbx.com/...",
          "width": 200
        }
      }
    },
    {
      "name": "Bob Johnson",
      "id": "555555555",
      "picture": {
        "data": {
          "height": 200,
          "is_silhouette": false,
          "url": "https://platform-lookaside.fbsbx.com/...",
          "width": 200
        }
      }
    }
  ],
  "paging": {
    "cursors": {
      "before": "MAZDZD...",
      "after": "QVFWWF..."
    }
  }
}
```

---

### Endpoint 3: Get User's Posts
**Endpoint:** `GET /me/posts`

**Purpose:** Retrieve the user's posts/status updates including message, creation time, and attached media.

**URL:** `https://graph.facebook.com/v18.0/me/posts`

**Required Fields:**
- `fields` (query): `id,message,created_time,picture,link,story`
- `limit` (query): Maximum number of results (1-100)
- `access_token` (query): OAuth 2.0 access token

**Example Request:**
```
GET https://graph.facebook.com/v18.0/me/posts?fields=id,message,created_time,picture,link,story&limit=50&access_token=YOUR_ACCESS_TOKEN
```

**Sample Response:**
```json
{
  "data": [
    {
      "message": "Just finished my project! #coding #facebook",
      "created_time": "2025-01-15T10:30:00+0000",
      "picture": "https://...",
      "id": "123456789_987654321"
    },
    {
      "story": "John Doe added a new photo.",
      "picture": "https://...",
      "created_time": "2025-01-14T15:45:00+0000",
      "id": "123456789_987654320"
    }
  ],
  "paging": {
    "cursors": {
      "before": "MAZDZD...",
      "after": "QVFWWF..."
    }
  }
}
```

---

### Endpoint 4: Get User's Photos
**Endpoint:** `GET /me/photos`

**Purpose:** Retrieve the user's uploaded photos with URLs and creation timestamps.

**URL:** `https://graph.facebook.com/v18.0/me/photos`

**Required Fields:**
- `fields` (query): `id,picture,created_time,source`
- `limit` (query): Maximum number of results (1-100)
- `access_token` (query): OAuth 2.0 access token

**Example Request:**
```
GET https://graph.facebook.com/v18.0/me/photos?fields=id,picture,created_time,source&limit=100&access_token=YOUR_ACCESS_TOKEN
```

**Sample Response:**
```json
{
  "data": [
    {
      "created_time": "2025-01-10T15:45:00+0000",
      "picture": "https://scontent.xx.fbcdn.net/...",
      "source": "https://scontent.xx.fbcdn.net/...",
      "id": "123456789_987654321"
    },
    {
      "created_time": "2025-01-08T12:20:00+0000",
      "picture": "https://scontent.xx.fbcdn.net/...",
      "source": "https://scontent.xx.fbcdn.net/...",
      "id": "123456789_987654320"
    }
  ],
  "paging": {
    "cursors": {
      "before": "MAZDZD...",
      "after": "QVFWWF..."
    }
  }
}
```

---

## 3️⃣ REQUIRED PARAMETERS

### Query Parameters (for all endpoints)

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `access_token` | string | ✅ Yes | OAuth 2.0 Bearer token obtained after user authentication |
| `fields` | string | ✅ Yes | Comma-separated list of fields to return (API determines available fields) |
| `limit` | integer | ❌ No | Maximum number of results per request (default: 25, max: 100) |
| `after` | string | ❌ No | Cursor for pagination (next page) |
| `before` | string | ❌ No | Cursor for pagination (previous page) |

### OAuth 2.0 Parameters (Authentication)

| Parameter | Value | Required |
|-----------|-------|----------|
| `client_id` | APP_ID from config | ✅ Yes |
| `redirect_uri` | Registered URI in app settings | ✅ Yes |
| `scope` | Space or comma-separated permissions | ✅ Yes |
| `state` | Random string for CSRF protection | ✅ Yes |
| `response_type` | `code` | ✅ Yes |

### OAuth Token Exchange Parameters

| Parameter | Description | Required |
|-----------|-------------|----------|
| `client_id` | Your Facebook App ID | ✅ Yes |
| `client_secret` | Your Facebook App Secret | ✅ Yes |
| `redirect_uri` | Must match registered URI | ✅ Yes |
| `code` | Authorization code from OAuth flow | ✅ Yes |

---

## 4️⃣ AUTHENTICATION

**Method:** OAuth 2.0 (Authorization Code Flow)

### Authentication Flow Steps:

1. **User clicks "Connect to Facebook"** button
2. **Redirect to Facebook** login/permission screen
3. **User grants permissions** (public_profile, email, user_friends, user_posts)
4. **Facebook redirects** back with authorization code
5. **Exchange code for access token** (on backend in production)
6. **Store token** in localStorage with expiry
7. **Make API requests** using Bearer token

### Required Scopes:

| Scope | Purpose |
|-------|---------|
| `public_profile` | Access user's public profile info (name, picture) |
| `email` | Access user's email address |
| `user_friends` | Access user's friends list |
| `user_posts` | Access user's posts and status updates |

### Token Security:

- ✅ **Short-lived tokens** (1-2 hours) - Used in this implementation
- ✅ **Long-lived tokens** (30-60 days) - For extended access
- ⚠️ **Never expose APP_SECRET** in frontend code
- ⚠️ **Use HTTPS only** in production
- ⚠️ **Validate state parameter** to prevent CSRF attacks

---

## 5️⃣ SAMPLE JSON RESPONSES

### User Profile Response
```json
{
  "id": "123456789",
  "name": "John Doe",
  "email": "john@example.com",
  "picture": {
    "data": {
      "height": 200,
      "is_silhouette": false,
      "url": "https://platform-lookaside.fbsbx.com/...",
      "width": 200
    }
  }
}
```

**UI Fields Displayed:**
- `name` → Profile heading
- `email` → Email display
- `picture.data.url` → Profile avatar image

---

### Friends List Response
```json
{
  "data": [
    {
      "name": "Jane Smith",
      "id": "987654321",
      "picture": {
        "data": {
          "url": "https://...",
          "height": 200,
          "width": 200
        }
      }
    }
  ]
}
```

**UI Fields Displayed:**
- `name` → Friend name
- `picture.data.url` → Friend's profile picture
- `id` → Friend ID (username display)

---

### Posts Response
```json
{
  "data": [
    {
      "message": "Just launched my new project!",
      "created_time": "2025-01-15T10:30:00+0000",
      "picture": "https://...",
      "id": "123456789_987654321"
    }
  ]
}
```

**UI Fields Displayed:**
- `message` or `story` → Post content
- `created_time` → Post date (formatted to MM/DD/YYYY)
- `picture` → Attached media
- User's name and avatar → From profile data

---

### Photos Response
```json
{
  "data": [
    {
      "created_time": "2025-01-10T15:45:00+0000",
      "source": "https://scontent.xx.fbcdn.net/...",
      "picture": "https://...",
      "id": "123456789_987654321"
    }
  ]
}
```

**UI Fields Displayed:**
- `source` or `picture` → Photo image URL
- `created_time` → Photo date (formatted to MM/DD/YYYY)

---

## 6️⃣ API TESTING USING POSTMAN

### Step 1: Setup Authorization

1. Open **Postman**
2. Create a **New Collection** → Name: "Facebook Graph API"
3. For each request, select **OAuth 2.0** under Authorization tab

### Step 2: Get Authorization Code

1. Go to `https://www.facebook.com/v18.0/dialog/oauth?client_id=YOUR_APP_ID&redirect_uri=YOUR_REDIRECT_URI&scope=public_profile,email,user_friends,user_posts&state=random_string`
2. Login with Facebook account
3. Grant permissions
4. Copy authorization code from redirect URL

### Step 3: Exchange Code for Token

**Request:**
```
POST https://graph.facebook.com/v18.0/oauth/access_token
Content-Type: application/x-www-form-urlencoded

client_id=YOUR_APP_ID
client_secret=YOUR_APP_SECRET
redirect_uri=YOUR_REDIRECT_URI
code=AUTHORIZATION_CODE
```

**Response (Success 200):**
```json
{
  "access_token": "EAAxxxxxxxxxxxxxxxxxx",
  "token_type": "bearer"
}
```

---

### Step 4: Test Endpoints

#### Test: Get User Profile
```
GET https://graph.facebook.com/v18.0/me?fields=id,name,email,picture&access_token=YOUR_ACCESS_TOKEN
```

**Success Response (200):**
```json
{
  "id": "123456789",
  "name": "John Doe",
  "email": "john@example.com",
  "picture": { "data": { "url": "https://..." } }
}
```

**Error Response (401 - Unauthorized):**
```json
{
  "error": {
    "message": "Invalid OAuth access token.",
    "type": "OAuthException",
    "code": 190
  }
}
```

---

#### Test: Get Friends
```
GET https://graph.facebook.com/v18.0/me/friends?fields=id,name,picture&limit=10&access_token=YOUR_ACCESS_TOKEN
```

**Success Response (200):**
```json
{
  "data": [
    {
      "name": "Jane Smith",
      "id": "987654321",
      "picture": { "data": { "url": "https://..." } }
    }
  ]
}
```

**Error Response (403 - Forbidden/Missing Permission):**
```json
{
  "error": {
    "message": "User request limited to friends of the app",
    "type": "OAuthException",
    "code": 4
  }
}
```

---

#### Test: Get Posts
```
GET https://graph.facebook.com/v18.0/me/posts?fields=id,message,created_time,picture&limit=10&access_token=YOUR_ACCESS_TOKEN
```

**Success Response (200):**
```json
{
  "data": [
    {
      "message": "Hello World!",
      "created_time": "2025-01-15T10:30:00+0000",
      "picture": "https://...",
      "id": "123456789_987654321"
    }
  ]
}
```

**Error Response (404 - Not Found):**
```json
{
  "error": {
    "message": "No data available",
    "type": "OAuthException",
    "code": 33
  }
}
```

---

#### Test: Get Photos
```
GET https://graph.facebook.com/v18.0/me/photos?fields=id,source,created_time&limit=10&access_token=YOUR_ACCESS_TOKEN
```

**Success Response (200):**
```json
{
  "data": [
    {
      "created_time": "2025-01-10T15:45:00+0000",
      "source": "https://scontent.xx.fbcdn.net/...",
      "id": "123456789_987654321"
    }
  ]
}
```

**Error Response (429 - Rate Limited):**
```json
{
  "error": {
    "message": "Please reduce your request rate.",
    "type": "OAuthException",
    "code": 17
  }
}
```

---

### Common Postman Error Scenarios

| Status | Error | Cause | Solution |
|--------|-------|-------|----------|
| 400 | Bad Request | Invalid parameters or malformed request | Check field names, URL encoding |
| 401 | Unauthorized | Invalid/expired access token | Re-authenticate and get new token |
| 403 | Forbidden | Missing required permissions/scope | Grant additional scopes in OAuth |
| 404 | Not Found | Invalid endpoint or resource doesn't exist | Check API endpoint and user has data |
| 429 | Too Many Requests | Rate limit exceeded | Wait and retry after 5 minutes |
| 500 | Server Error | Facebook API error | Retry request, check status page |

---

## 7️⃣ FETCH DATA (JAVASCRIPT)

### Setup Access Token

```javascript
const accessToken = localStorage.getItem('facebookAccessToken');
```

### Example: Fetch User Profile

```javascript
async function getUserProfile() {
    const params = new URLSearchParams({
        fields: 'id,name,email,picture.height(200).width(200)',
        access_token: accessToken
    });

    const response = await fetch(
        `https://graph.facebook.com/v18.0/me?${params}`,
        { method: 'GET' }
    );

    const data = await response.json();
    return data;
}

// Usage
const profile = await getUserProfile();
console.log(profile.name); // "John Doe"
```

### Example: Fetch Friends with Async/Await

```javascript
async function getFriends() {
    try {
        const params = new URLSearchParams({
            fields: 'id,name,picture.height(200).width(200)',
            limit: 100,
            access_token: accessToken
        });

        const response = await fetch(
            `https://graph.facebook.com/v18.0/me/friends?${params}`
        );

        if (!response.ok) throw new Error('Failed to fetch friends');

        const data = await response.json();
        return data.data; // Array of friends
    } catch (error) {
        console.error('Error:', error);
        showError('Could not load friends');
    }
}
```

### Example: Fetch Posts with Error Handling

```javascript
async function getPosts() {
    try {
        showLoading();

        const params = new URLSearchParams({
            fields: 'id,message,created_time,picture,link',
            limit: 50,
            access_token: accessToken
        });

        const response = await fetch(
            `https://graph.facebook.com/v18.0/me/posts?${params}`
        );

        const data = await response.json();

        if (response.status === 401) {
            handleLogout();
            throw new Error('Session expired');
        } else if (response.status === 403) {
            throw new Error('Permission denied');
        } else if (!response.ok) {
            throw new Error(data.error?.message || 'API Error');
        }

        return data.data;
    } catch (error) {
        handleApiError(error);
    } finally {
        hideLoading();
    }
}
```

### Modular API Functions

```javascript
// Reusable function to make FB API calls
async function facebookApiCall(endpoint, fields, limit = 50) {
    const params = new URLSearchParams({
        fields: fields,
        limit: limit,
        access_token: accessToken
    });

    const response = await fetch(
        `https://graph.facebook.com/v18.0${endpoint}?${params}`
    );

    return handleApiResponse(response);
}

// Usage
const profile = await facebookApiCall('/me', 'id,name,email,picture');
const friends = await facebookApiCall('/me/friends', 'id,name,picture', 100);
const posts = await facebookApiCall('/me/posts', 'id,message,created_time', 50);
```

---

## 8️⃣ DISPLAY DATA IN HTML (DOM)

### Profile Card

```javascript
function displayProfile(profile) {
    document.getElementById('profileName').textContent = profile.name;
    document.getElementById('profileEmail').textContent = profile.email;
    document.getElementById('profileImage').src = profile.picture.data.url;
}
```

**HTML Structure:**
```html
<div class="profile-section">
    <img id="profileImage" class="profile-pic">
    <h2 id="profileName"></h2>
    <p id="profileEmail"></p>
</div>
```

---

### Friends Grid

```javascript
function displayFriends(friends) {
    const container = document.getElementById('friendsContainer');
    container.innerHTML = '';

    friends.forEach(friend => {
        const card = document.createElement('div');
        card.className = 'friend-card';
        card.innerHTML = `
            <img src="${friend.picture.data.url}" class="friend-image">
            <h3>${friend.name}</h3>
            <p>@${friend.id}</p>
        `;
        container.appendChild(card);
    });
}
```

**HTML Structure:**
```html
<div id="friendsContainer" class="friends-container">
    <!-- Friend cards generated here -->
</div>
```

---

### Posts List

```javascript
function displayPosts(posts) {
    const container = document.getElementById('postsContainer');
    
    posts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'post-card';
        card.innerHTML = `
            <h3>${userProfile.name}</h3>
            <p class="post-date">${new Date(post.created_time).toLocaleDateString()}</p>
            <p class="post-message">${post.message || 'No message'}</p>
            ${post.picture ? `<img src="${post.picture}">` : ''}
        `;
        container.appendChild(card);
    });
}
```

---

### Photos Gallery

```javascript
function displayPhotos(photos) {
    const container = document.getElementById('photosContainer');
    
    photos.forEach(photo => {
        const card = document.createElement('div');
        card.className = 'photo-card';
        card.innerHTML = `
            <img src="${photo.source}" class="photo-image">
            <p>${new Date(photo.created_time).toLocaleDateString()}</p>
        `;
        container.appendChild(card);
    });
}
```

---

## 9️⃣ ERROR HANDLING

### Error Types

```javascript
const ErrorTypes = {
    INVALID_INPUT: 'invalid_input',
    NETWORK_ERROR: 'network_error',
    AUTH_ERROR: 'auth_error',
    PERMISSION_ERROR: 'permission_error',
    NOT_FOUND: 'not_found',
    RATE_LIMIT: 'rate_limit',
    SERVER_ERROR: 'server_error'
};
```

### Error Handling Implementation

```javascript
function handleApiError(error) {
    console.error('API Error:', error);
    
    if (error.message.includes('401')) {
        showError('Your session has expired. Please log in again.');
        handleLogout();
    } else if (error.message.includes('403')) {
        showError('Permission denied. Check your app permissions.');
    } else if (error.message.includes('404')) {
        showError('Resource not found. Data may have been deleted.');
    } else if (error.message.includes('429')) {
        showError('Too many requests. Please wait a moment.');
    } else {
        showError(error.message || 'An error occurred. Please try again.');
    }
}
```

### Input Validation

```javascript
function validateInput(input) {
    if (!input || input.trim() === '') {
        showError('Please provide a valid input');
        return false;
    }
    
    // Remove dangerous characters
    input = input.trim().replace(/<[^>]*>/g, '');
    
    return true;
}
```

### Loading State

```javascript
function showLoading() {
    document.getElementById('loadingIndicator').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loadingIndicator').style.display = 'none';
}
```

---

## 🔟 INPUT VALIDATION

```javascript
function validateAuthInput(code) {
    // Check code is not empty
    if (!code || code.trim() === '') {
        showError('Authorization failed: No code received');
        return false;
    }

    // Check code length (usually 100+ chars)
    if (code.length < 20) {
        showError('Invalid authorization code');
        return false;
    }

    return true;
}

function validateLimitParameter(limit) {
    // Default to 50, max 100
    if (!limit || limit < 1) return 50;
    if (limit > 100) return 100;
    return parseInt(limit);
}
```

---

## 1️⃣1️⃣ LOADING STATE

**HTML:**
```html
<div id="loadingIndicator" class="loading-indicator" style="display: none;">
    <div class="spinner"></div>
    <p>Loading...</p>
</div>
```

**CSS:**
```css
.spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #e5e7eb;
    border-top-color: #1877F2;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}
```

---

## 1️⃣2️⃣ RESPONSIVE DESIGN

The application is fully responsive:

- **Desktop** (1200px+): Full 4-column grids
- **Tablet** (768px): 2-3 column grids
- **Mobile** (480px): Single column layout

**Breakpoints:**
```css
@media (max-width: 768px) { ... }
@media (max-width: 480px) { ... }
```

---

## 1️⃣3️⃣ FILE STRUCTURE

```
facebook-graph-api/
├── index.html          (HTML structure)
├── style.css           (All styling)
├── script.js           (All JavaScript logic)
├── config.js           (Configuration file)
└── README.md           (This documentation)
```

---

## 1️⃣4️⃣ CODE ORGANIZATION

### API Logic
```javascript
async function getUserProfile() { ... }
async function getUserFriends() { ... }
async function getUserPosts() { ... }
async function getUserPhotos() { ... }
```

### DOM Logic
```javascript
function displayUserProfile(profile) { ... }
function displayFriends(data) { ... }
function displayPosts(data) { ... }
function displayPhotos(data) { ... }
```

### Utility Functions
```javascript
function generateRandomString(length) { ... }
function validateInput(input) { ... }
function formatDate(timestamp) { ... }
```

---

## 1️⃣5️⃣ UI REQUIREMENTS

✅ **Input Field/Search Bar** - Search functionality can be added
✅ **Buttons or Dropdowns** - Connect, Refresh, Tab navigation
✅ **Results Container** - Friends, Posts, Photos sections
✅ **Error Message Container** - Error display with close button
✅ **Loading Indicator** - Spinning animation with "Loading..." text
✅ **Profile Section** - User info display
✅ **Tab Navigation** - Switch between Friends/Posts/Photos

---

## 1️⃣6️⃣ API KEY & TOKEN SECURITY

### ❌ What NOT to do
```javascript
// DON'T: Hardcode credentials
const APP_SECRET = 'abc123xyz'; // NEVER!
```

### ✅ What TO do
```javascript
// DO: Use placeholder in config
const CONFIG = {
    APP_ID: 'YOUR_APP_ID_HERE',
    APP_SECRET: 'YOUR_APP_SECRET_HERE'
};
```

### Security Best Practices
- ✅ Never commit secrets to GitHub
- ✅ Use .gitignore for sensitive files
- ✅ Store tokens in localStorage with expiry
- ✅ Use HTTPS only in production
- ✅ Validate state parameter in OAuth
- ✅ Never expose APP_SECRET in frontend

---

## 1️⃣7️⃣ GITHUB COLLABORATION REQUIREMENTS

### Repository Setup

1. **Create shared GitHub repository**
   ```bash
   git init
   git remote add origin https://github.com/team/facebook-graph-api
   ```

2. **Create team branches**
   ```bash
   git checkout -b feature/auth-handler
   git checkout -b feature/api-logic
   git checkout -b feature/ui-design
   git checkout -b feature/documentation
   ```

3. **Make meaningful commits**
   ```bash
   git commit -m "feat: Implement OAuth 2.0 authentication flow"
   git commit -m "feat: Add friends display with profile cards"
   git commit -m "feat: Create responsive layout for desktop/mobile"
   git commit -m "docs: Add API documentation and README"
   ```

4. **Create Pull Requests**
   - Describe changes clearly
   - Link to issues
   - Request peer review

5. **Merge conflicts**
   - Resolve conflicts locally
   - Test before merging
   - Keep main branch stable

---

## 1️⃣8️⃣ ROLE ASSIGNMENT

Each team member must have a clear, documented role:

### Role 1: API & Authentication Handler
**Responsibilities:**
- Implement OAuth 2.0 flow
- Handle token exchange
- Create reusable API functions
- Test all endpoints with Postman

**Files:** `config.js`, `script.js` (API functions)

---

### Role 2: JavaScript Logic / Data Processing
**Responsibilities:**
- Implement data fetching logic
- Handle API responses
- Create data transformations
- Implement error handling

**Files:** `script.js` (data processing functions)

---

### Role 3: UI & CSS Designer
**Responsibilities:**
- Create responsive HTML structure
- Design CSS styling
- Implement loading states
- Ensure mobile compatibility

**Files:** `index.html`, `style.css`

---

### Role 4: GitHub & Documentation Manager
**Responsibilities:**
- Manage GitHub repository
- Write comprehensive documentation
- Create README.md
- Document API endpoints
- Track team contributions

**Files:** `README.md`, Postman collection export

---

## 1️⃣9️⃣ DEMO VIDEO REQUIREMENTS

Your demo video (5-10 minutes) must include:

### Part 1: API Testing in Postman (2 minutes)
- [ ] Show Postman collection setup
- [ ] Demonstrate OAuth token exchange
- [ ] Test `/me` endpoint with success response
- [ ] Test `/me/friends` endpoint
- [ ] Test `/me/posts` endpoint
- [ ] Test `/me/photos` endpoint
- [ ] Show error response (401, 403, 404)
- [ ] Explain headers and parameters

### Part 2: Website Functionality (2 minutes)
- [ ] Click "Connect to Facebook"
- [ ] Show Facebook OAuth login screen
- [ ] Grant permissions
- [ ] Display user profile section
- [ ] Show friends list
- [ ] Show posts section
- [ ] Show photos gallery
- [ ] Click "Disconnect" button

### Part 3: API Request → Response Flow (1 minute)
- [ ] Open Developer Tools (F12)
- [ ] Show Network tab
- [ ] Perform API request
- [ ] Show request headers (Authorization, Content-Type)
- [ ] Show response payload
- [ ] Explain JSON structure

### Part 4: Error Handling (1 minute)
- [ ] Show invalid token error
- [ ] Show "Loading..." indicator
- [ ] Show error message container
- [ ] Demonstrate reconnection

### Part 5: GitHub Repository (1 minute)
- [ ] Show team repository on GitHub
- [ ] Display all team members' branches
- [ ] Show meaningful commits from each member
- [ ] Show Pull Request history
- [ ] Demonstrate merge to main branch
- [ ] Explain each member's contribution

### Part 6: Team Contributions (1 minute)
- [ ] Each member briefly explains their role
- [ ] Discuss challenges faced
- [ ] Explain solutions implemented
- [ ] Answer questions about the project

---

## 📱 Testing Checklist

- [ ] User can authenticate with Facebook
- [ ] Profile displays user info (name, email, picture)
- [ ] Friends list loads and displays correctly
- [ ] Posts display with dates and images
- [ ] Photos gallery displays all photos
- [ ] Tab switching works smoothly
- [ ] Loading indicator appears during API calls
- [ ] Error messages display correctly
- [ ] Logout functionality works
- [ ] Responsive design works on mobile (480px)
- [ ] Responsive design works on tablet (768px)
- [ ] No console errors
- [ ] Token expires and user must re-authenticate
- [ ] API calls include proper error handling

---

## 🚀 Quick Start

1. **Create Facebook App** at https://developers.facebook.com
2. **Add Redirect URI** to app settings
3. **Update config.js** with your credentials
4. **Open index.html** with Live Server
5. **Click "Connect to Facebook"**
6. **Grant permissions**
7. **Explore your data!**

---

## 📚 Resources

- [Facebook Graph API Docs](https://developers.facebook.com/docs/graph-api)
- [OAuth 2.0 Flow](https://developers.facebook.com/docs/facebook-login/web)
- [Available Fields](https://developers.facebook.com/docs/graph-api/reference/user)
- [Postman Guide](https://learning.postman.com/docs/getting-started/overview/)

---

**Created with ❤️ by your development team**
