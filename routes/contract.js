const express = require('express');
const router = express.Router();

router.post('/contract', (req, res) => {
  const { name, email, service, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please complete the required fields.'
    });
  }

  console.log('Contract request received:', req.body);

  res.status(200).json({
    success: true,
    message: 'Your contract request was received.'
  });
});

module.exports = router;