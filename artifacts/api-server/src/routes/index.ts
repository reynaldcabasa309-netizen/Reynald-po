import { Router, type IRouter } from "express";
import healthRouter from "./health";
import keysRouter from "./keys";
import robloxRouter from "./roblox";

const router: IRouter = Router();

router.use(healthRouter);
router.use(keysRouter);
router.use(robloxRouter);

export default router;
