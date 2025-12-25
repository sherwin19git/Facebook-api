const express = require('express');
const path = require('path');
const axios = require('axios');
const app = express();

const PORT = 3000;

// Load config
const CONFIG = {
    APP_ID: '1855700001982829',
    APP_SECRET: '5b0b8b54e48a14b17344fbe6b38fd3ac',
    REDIRECT_URI: 'https://nonsatirizing-streaklike-eve.ngrok-free.dev/facebook-graph-api/callback'
};

// Middleware
app.use(express.json());

// Serve static files from root
app.use(express.static(path.join(__dirname)));

// Serve static files from /facebook-graph-api path as well
app.use('/facebook-graph-api', express.static(path.join(__dirname)));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/facebook-graph-api/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// OAuth Callback Handler
app.get('/facebook-graph-api/callback', async (req, res) => {
    const { code, state } = req.query;

    if (!code) {
        return res.status(400).send('No authorization code received');
    }

    try {
        // Exchange code for access token
        const tokenResponse = await axios.get('https://graph.facebook.com/v18.0/oauth/access_token', {
            params: {
                client_id: CONFIG.APP_ID,
                client_secret: CONFIG.APP_SECRET,
                redirect_uri: CONFIG.REDIRECT_URI,
                code: code
            }
        });

        const accessToken = tokenResponse.data.access_token;

        // Redirect back to main page with token in URL (or use session)
        res.redirect(`/?token=${accessToken}&state=${state}`);
    } catch (error) {
        console.error('Token exchange error:', error.message);
        res.status(500).send('Failed to exchange code for token: ' + error.message);
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Ngrok forwarding to: https://nonsatirizing-streaklike-eve.ngrok-free.dev`);
});
