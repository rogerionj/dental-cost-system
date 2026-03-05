const { Router } = require('express');

const router = Router();

router.get('/health', (req, res) => {
  res.json({ success: true, message: 'API online', timestamp: new Date().toISOString() });
});

// Feature routes will be added here
// Example: router.use('/procedures', require('./procedures'));

module.exports = router;
