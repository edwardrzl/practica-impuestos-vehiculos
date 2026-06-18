import { Router } from "express";
import * as controller from "../controllers/pagoController.js";

const router = Router();

router.post("/", controller.pagarVigencia);

export default router;