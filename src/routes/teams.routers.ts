import { Router } from "express";
import { createTeam, getTeams, deleteTeam, getTeamById } from "../controllers/teamControllers";


const router = Router();

router.get('/', getTeams);
router.post('/', createTeam);
router.get('/:id', getTeamById)
router.delete('/:id', deleteTeam )



export default router