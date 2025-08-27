import express from "express"
import { CreateTodo,getAll,markbyId,deleteTodoById, delall } from "../Controllers/Todo.Controller.js"
const router = express.Router();
router.route("/getAll").get(getAll)
router.route("/create").post(CreateTodo)
router.route("/update/:id").post(markbyId);
router.route("/delete/:id").get(deleteTodoById);
router.route("/deleteall").get(delall);
export default router;