import express from "express";
import { register, login, logout } from "../controllers/authcontrollers.js";

const router = express.Router();
//over here is simply the definitons of the routes incl. what the http method is and what the route part name is.
//The actual logic goes in the controller file. This is a good practice to separate the logic from the route definitions.
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

export default router;
