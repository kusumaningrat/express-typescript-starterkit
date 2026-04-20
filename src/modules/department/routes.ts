import express from "express";
import departmentController from "./controller";
import { asyncHandler } from "../../utils/asyncHandler";

const router = express.Router();

router.get("/", asyncHandler(departmentController.getAll));
router.get("/:id", asyncHandler(departmentController.getOne));
router.post("/", asyncHandler(departmentController.create));
router.put("/:id", asyncHandler(departmentController.update));
router.delete("/:id", asyncHandler(departmentController.destroy));

export default router;
