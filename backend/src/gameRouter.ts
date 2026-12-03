import { Router } from "express";
import { postGame , postAllGames , getAllGames , putGame , deleteGame } from "./gameControllers.js";

const router = Router();

router.post("/game",postGame);
router.post("/games",postAllGames);
router.get("/games",getAllGames);
router.put("/game/:id",putGame);
router.delete("/game/:id",deleteGame);

export default router;