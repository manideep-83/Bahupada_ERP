const axios = require('axios');
require('dotenv').config();

let accessToken = "";

async function refreshAccessToken() {
    try {
        const res = await axios.post("https://accounts.zoho.in/oauth/v2/token", null, {
            params: {
                refresh_token: process.env.ZOHO_REFRESH_TOKEN,
                client_id: process.env.ZOHO_CLIENT_ID,
                client_secret: process.env.ZOHO_CLIENT_SECRET,
                grant_type: "refresh_token"
            }
        });
        accessToken = res.data.access_token;
        console.log("✅ Zoho token refreshed",process.env.ZOHO_REFRESH_TOKEN);
    } catch (err) {
        console.error("❌ Token refresh failed:", err.response?.data || err.message);
    }
}

// Initial refresh
refreshAccessToken();

// Refresh every 55 minutes automatically
setInterval(refreshAccessToken, 55 * 60 * 1000);

function zohoHeaders() {
    return {
        Authorization: `Zoho-oauthtoken ${accessToken}`
    };
}

module.exports = { zohoHeaders };
