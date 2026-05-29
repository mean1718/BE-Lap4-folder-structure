import express from "express";
import * as controller from "../controllers/journalistController.js";

const router = express.Router();

router.get("/", controller.getJournalists);
router.get("/:id", controller.getJournalist);
router.post("/", controller.createJournalist);
router.put("/:id", controller.updateJournalist);
router.delete("/:id", controller.deleteJournalist);

export default router;
