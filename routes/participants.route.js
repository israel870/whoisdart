const express = require('express');
const {postParticipant} = require('../controller/participant.controller')
const router = express.Router();

router.post('/postparticipant', postParticipant);

module.exports = router;