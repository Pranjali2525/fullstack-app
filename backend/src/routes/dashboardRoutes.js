const express = require('express');
const router = express.Router();
const { getStats, getLeads, getTasks, getUsers } = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); // All dashboard routes are protected

router.get('/stats', getStats);
router.get('/leads', getLeads);
router.get('/tasks', getTasks);
router.get('/users', getUsers);

module.exports = router;
