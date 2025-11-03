import { Router } from "express";
import {createTodo, deleteTodo, getTodos, toggleTodoCompletion, updateTodo} from "../controllers/todo.controllers.js"

const router = Router();

router.post("/createTodo", createTodo);
router.get("/getTodos", getTodos);
router.put("/updateTodo/:id", updateTodo);
router.delete("/deleteTodo/:id", deleteTodo);
router.patch("/toggleTodoCompletion/:id", toggleTodoCompletion);

export default router;