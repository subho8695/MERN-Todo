import { Todo } from "../Models/TodoModel.js";
export const CreateTodo = async (req, res) => {
  try {
    const { text,isactive } = req.body;
    const newtodo = await Todo.create({
        todoItem: text,
        isActive: isactive,
    });
    return res.status(201).json({
      msg: "Todo Created Successfully",
      newtodo,
      success: true,
    });
  } catch (e) {
    console.log(e);
  }
};

export const getAll = async (req, res) => {
  try {
    const todos = await Todo.find();
    if (!todos) {
      return res.status(404).json({
        msg: "Todos Not Found",
        success: false,
      });
    }
    return res.status(201).json({
      todos,
      success: true,
    });
  } catch (e) {
    console.log(e);
  }
};

export const markbyId = async (req, res) => {
  try {
    const id = req.params.id;
    const todo = await Todo.findById(id);
    if (!todo) {
      return res.status(404).json({
        msg: "Todo Not found",
        success: false,
      });
    }
    todo.isActive = false;
    await todo.save();
    return res.status(201).json({
      msg: "State Updated SuccsesFully",
      success: true,
    });
  } catch (e) {
    console.log(e);
  }
};

export const deleteTodoById = async (req, res) => {
  try {
    const id = req.params.id;
    const todo = await Todo.findById(id);
    if (!todo) {
      return res.status(404).json({
        msg: "Todo Not found",
        success: false,
      });
    }
    await Todo.findByIdAndDelete(id);
    return res.status(201).json({
      msg: "Todo Deleted Successfully",
      success: true,
    });
  } catch (e) {
    console.log(e);
  }
};

export const delall = async (req, res) => {
  try {
    const ress = await Todo.deleteMany({});
    return res.status(201).json({
      msg: "Deleted All Successflly",
      ress,
      success: true,
    });
  } catch (e) {
    console.log(e);
  }
};
