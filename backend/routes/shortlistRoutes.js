import { Router } from "express";
import { body } from "express-validator";
import {
  addToShortlist,
  getShortlist,
  removeFromShortlist,
} from "../controllers/shortlistController.js";
import { validate } from "../middleware/validate.js";
import { identifyUser } from "../middleware/identifyUser.js";

const router = Router();

router.use(identifyUser);

router.post("/", [body("carId").isMongoId()], validate, addToShortlist);
router.get("/", getShortlist);
router.delete("/:id", removeFromShortlist);

export default router;
