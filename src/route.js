import express from "express";
import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from "./controller.js";

const router = express.Router();

// CREATE
router.post("/", createTask);

// READ ALL
router.get("/", getAllTasks);

// READ ONE
router.get("/:id", getTaskById);

// UPDATE
router.patch("/:id", updateTask);

// DELETE
router.delete("/:id", deleteTask);

export default router;
