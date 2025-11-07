import {Router} from 'express'
import { deletePlayer, getPlayers, getPlayersById, postPlayer, updatePlayer } from '../controllers/players-controllers'
import { getClubs } from '../controllers/clubs-controllers'

const router = Router()//cria gerenciador de rotas

router.get("/players", getPlayers)
router.get("/players/:id", getPlayersById)
router.post("/players", postPlayer)
router.delete("/players/:id", deletePlayer)
router.patch("/players/:id", updatePlayer)

router.get("/clubs", getClubs)

export default router