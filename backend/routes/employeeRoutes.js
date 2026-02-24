import { verifyToken, authorizeRole } from "../middleware/authMiddleware.js";
import express from "express";
import {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} from "../controllers/employeeController.js";

const router = express.Router();

router.get("/", verifyToken, getEmployees);

router.post("/", verifyToken, authorizeRole("admin"), addEmployee);

router.put("/:id", verifyToken, authorizeRole("admin"), updateEmployee);

router.delete("/:id", verifyToken, authorizeRole("admin"), deleteEmployee);

export default router;