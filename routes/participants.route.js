const express = require('express');

const router = express.Router();

router.post('/postParticipant', postParticipant);

module.exports = router;