const router = require('express').Router();
const userRoutes = require('./routes/user.js');
router.use('/api', userRoutes);
module.exports = router;