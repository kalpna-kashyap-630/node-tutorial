import express from "express";
import { signupValidation, loginupValidation } from "../validation/AuthValidation.js";
import {signup, login} from "../controller/AuthController.js"

const router = express.Router();

router.post("/login", loginupValidation, login);
router.post("/signup", signupValidation, signup);

export default router;
