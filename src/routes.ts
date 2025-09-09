import {Router} from "express";
import * as PlayerController from "./controllers/players-controller";

const router = Router();

router.get("/player", PlayerController.getPlayer);
router.post("/players", PlayerController.postPlayer);

router.get("/player/:id", PlayerController.getPlayerById);

export default router;