import express from "express";
import {
  getDepartments,
  addDepartment,
  deleteDepartment,
} from "../controllers/departmentController.js";

import { verifyToken, authorizeRole } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, getDepartments);
router.post("/", verifyToken, authorizeRole("admin"), addDepartment);
router.delete("/:id", verifyToken, authorizeRole("admin"), deleteDepartment);

export default router;