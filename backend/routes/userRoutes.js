import express from "express";
import { createUser } from "../controllers/userController.js"

const router = express.Router();

router.post("/", createUser);
// router.route("/").get() -> in this syntax what we do is provide the route and then .request method and the conroller function.

export default router;