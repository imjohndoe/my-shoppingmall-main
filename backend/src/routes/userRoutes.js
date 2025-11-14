const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
    res.json({ message: 'userRoutes placeholder' });
});

module.exports = router;

