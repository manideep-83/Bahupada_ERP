const express = require('express');
const router = express.Router();
const axios = require('axios');
const { zohoHeaders } = require('../zoho');

// GET all Products and show
router.get('/', async (req, res) => {
    try {
        const orgId = process.env.ZOHO_ORG_ID; 
        const response = await axios.get(
            `https://www.zohoapis.in/inventory/v1/items?organization_id=${orgId}`,
            { headers: zohoHeaders() }
        );
        res.json(response.data.items);
    } catch (err) {
        res.status(500).json({ error: err.response?.data || err.message });
    }
});
//Delete The product
router.get('/delete/:id',async (req,res)=>{
    try {
        const id=req.id;
        const orgId = process.env.ZOHO_ORG_ID; 
        const response = await axios.get(
            `https://www.zohoapis.in/inventory/v1/items/${id}?organization_id=${orgId}`,
            { headers: zohoHeaders() }
        );
        res.json(response.message);
    } catch (err) {
        res.status(500).json({ error: err.response?.data || err.message });
    }
});
//Create the product
router.get('/create',async (req,res)=>{

});

router.get('/t', async (req, res) => {
   res.json("response.data.items");
});

module.exports = router;
