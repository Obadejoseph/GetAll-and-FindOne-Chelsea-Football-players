const {createPlayer, getPlayer, getPlayerName,getPlayerPosition} = require('../controller/playerController')

const router = require('express').Router()

router.post("/team-creation", createPlayer);
router.get("/get-All-players",getPlayer);
router.get("/get-Player-By-Name/:playerName",getPlayerName)
router.get("/get-Player-By-Position/:position",getPlayerPosition);

module.exports = router