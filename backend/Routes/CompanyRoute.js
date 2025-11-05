const express = require('express');
const router = express.Router();
const axios = require('axios');
const { zohoHeaders } = require('../zoho');
//Retrieve products
router.get('/product/Retrieve',async (req,res)=>{
try {
            const orgId = process.env.ZOHO_ORG_ID; 
            const response = await axios.get(
                `https://www.zohoapis.in/inventory/v1/items?organization_id=${orgId}`,
                { headers: zohoHeaders() }
            );
            res.json(response.data);
        } catch (err) {
            res.status(500).json({ error: err.response?.data || err.message });
        }
});
// Retrieve suppliers
router.get('/RetrieveVendors',async (req,res)=>{
    try {
            const orgId = process.env.ZOHO_ORG_ID; 
            const response = await axios.get(
                `https://www.zohoapis.in/books/v3/contacts?organization_id=${orgId}&contact_type=vendor`,
                { headers: zohoHeaders() }
            );
            res.json(response.data);
        } catch (err) {
            res.status(500).json({ error: err.response?.data || err.message });
        }
});
//Creating purchase Order
router.post('/purchaseorder/create', async (req, res) => {
  const orgId = process.env.ZOHO_ORG_ID;
  try {
    const response = await axios.post(
      `https://www.zohoapis.in/inventory/v1/purchaseorders?organization_id=${orgId}`,
      req.body,
      { headers: zohoHeaders() }
    );
    res.json(response.data);
  } catch (err) {
    console.error("❌ Error creating purchase order:", err.response?.data || err.message);
    res.status(500).json({ error: err.response?.data || err.message });
  }
});
//Retrieve purchase order
router.get('/purchaseorder/Retrieve',async(req,res)=>{
     const orgId = process.env.ZOHO_ORG_ID;
    try {
        const response = await axios.get(
        `https://www.zohoapis.in/inventory/v1/purchaseorders?organization_id=${orgId}`,
        { headers: zohoHeaders() }
        );
        res.json(response.data);
    } 
    catch (err) {
        console.error("Error retrieving:", err.response?.data || err.message);
        res.status(500).json({ error: err.response?.data || err.message });
    }
});
//Create Purchase return
router.post('/purchasereturn/create', async (req, res) => {
   const orgId = process.env.ZOHO_ORG_ID;
  try {
    const response = await axios.post(
      `https://www.zohoapis.in/books/v3/vendorcredits?organization_id=${orgId}`,
      req.body,
      { headers: zohoHeaders() }
    );
    res.json(response.data);
  } catch (err) {
    console.error(" Error creating purchase Return:", err.response?.data || err.message);
    res.status(500).json({ error: err.response?.data || err.message });
  }
});
// Retrieve Purchase return
router.get('/vendorcredit/Retrieve', async (req, res) => {
    const orgId = process.env.ZOHO_ORG_ID;
  try {
    const response = await axios.get(
      `https://www.zohoapis.in/books/v3/vendorcredits?organization_id=${orgId}`,
      { headers: zohoHeaders() }
    );
    console.log(response.data)
    res.json(response.data);
  } catch (err) {
    console.error("Error fetching purchase returns:", err.response?.data || err.message);
    res.status(500).json({ error: err.response?.data || err.message });
  }
});
//Retrieve GRN
//cheyalem - godown id required
router.post('/purchaserecieve/create', async (req, res) => {
  try {
    const response = await axios.post(
      `https://www.zohoapis.in/inventory/v1/purchasereceives?organization_id=${orgId}`,
      req.body,
      { headers: zohoHeaders() }
    );
    res.json(response.data);
  } catch (err) {
    console.error(" Error creating purchase Recieve:", err.response?.data || err.message);
    res.status(500).json({ error: err.response?.data || err.message });
  }
});
//Retrieve GRN
router.get('/GRN/Retrieve', async (req, res) => {
    const orgId = process.env.ZOHO_ORG_ID;
  try {
    const response = await axios.get(
      `https://www.zohoapis.in/inventory/v1/purchasereceives?organization_id=${orgId}`,
      { headers: zohoHeaders() }
    );
    console.log(response.data)
    res.json(response.data);
  } catch (err) {
    console.error("Error fetching purchase returns:", err.response?.data || err.message);
    res.status(500).json({ error: err.response?.data || err.message });
  }
});




router.get('/t', async (req, res) => {
   res.json("response.data.items");
});

module.exports = router;
