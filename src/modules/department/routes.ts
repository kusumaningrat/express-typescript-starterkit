import express from "express";
import departmentController from "./controller";
import { asyncHandler } from "../../utils/asyncHandler";
import { validate } from "../../middleware/validation.middleware";
import { createDepartmentSchema, updateDepartmentSchema } from "./validation";

const router = express.Router();

router.get("/", asyncHandler(departmentController.getAll));
router.get("/:id", asyncHandler(departmentController.getOne));
router.post(
  "/",
  validate(createDepartmentSchema),
  asyncHandler(departmentController.create),
);
router.put(
  "/:id",
  validate(updateDepartmentSchema),
  asyncHandler(departmentController.update),
);
router.delete("/:id", asyncHandler(departmentController.destroy));

export default router;
