import { Router } from "express";
import { postGame , postAllGames , getAllGames , putGame , deleteGame } from "./gameControllers.js";
import { registerUser , loginUser } from "./userControllers.js";

const router = Router();

router.post("/game",postGame);
router.post("/games",postAllGames);
router.get("/games",getAllGames);
router.put("/game/:id",putGame);
router.delete("/game/:id",deleteGame);
router.post("/register",registerUser);
router.post("/login",loginUser);

export default router;