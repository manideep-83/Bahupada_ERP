const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();
const { zohoHeaders } = require('./zoho');

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req,res)=>{
    res.send("Backend is running ✅");
});

// OAuth callback to capture authorization code
app.get('/oauth/callback', async (req, res) => {
    const code = req.query.code;
     try {
        const response = await axios.post(
            "https://accounts.zoho.in/oauth/v2/token",
            null,
            {
                params: {
                    code: code,
                    client_id: process.env.ZOHO_CLIENT_ID,
                    client_secret: process.env.ZOHO_CLIENT_SECRET,
                    redirect_uri: "http://localhost:5000/oauth/callback",
                    grant_type: "authorization_code"
                }
            }
        );
        const { access_token, refresh_token } = response.data;
        console.log("Acess token:", access_token);
        console.log("Refresh token:", refresh_token);
       res.send(`Authorization successful! Check console for refresh token. ${access_token} , ${refresh_token}`);
    } 
    catch (err) {
        res.status(500).send(err.response?.data || err.message);
    }
});
//route to get products
app.use('/Product',require('./Routes/ItemRoute'));
//route for company related
app.use('/Company',require('./Routes/CompanyRoute'))

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
    console.log(`🚀 Backend running on http://localhost:${PORT}`)
);
