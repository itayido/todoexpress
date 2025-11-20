var express = require("express");
var router = express.Router();
const Joi = require("joi");
const app = express();
const todoSchema = Joi.object({
  task: Joi.string().min(4).required(),
});

app.use(express.json());
const todos = require("../public/json/todos.json");
console.log(todos);
// const todos = [
//   {
//     id: 1,
//     task: "Buy groceries",
//     completed: false,
//   },
//   {
//     id: 2,
//     task: "Finish homework",
//     completed: false,
//   },
//   {
//     id: 3,
//     task: "Clean the kitchen",
//     completed: true,
//   },
//   {
//     id: 4,
//     task: "Pay electricity bill",
//     completed: false,
//   },
//   {
//     id: 5,
//     task: "Call mom",
//     completed: true,
//   },
//   {
//     id: 6,
//     task: "Schedule dentist appointment",
//     completed: false,
//   },
//   {
//     id: 7,
//     task: "Prepare presentation",
//     completed: false,
//   },
//   {
//     id: 8,
//     task: "Water plants",
//     completed: true,
//   },
//   {
//     id: 9,
//     task: "Go for a 30-minute walk",
//     completed: false,
//   },
//   {
//     id: 10,
//     task: "Organize desk",
//     completed: true,
//   },
// ];

/* GET users listing. */
router.get("/", function (req, res) {
  res.send(todos);
});

//get specific user
router.get("/:id", (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).send("To do not found");
  res.send(todo);
});

//post new user
router.post("/", (req, res) => {
  //   const { error } = todoSchema.validate(req.body);

  //   if (error) {
  //     return res.status(400).send(error.details[0].message);
  //   }

  const newTodo = {
    id: todos.length + 1,
    task: req.body.task,
    completed: false,
  };

  todos.push(newTodo);
  res.send(newTodo);
});

//delete new user
router.delete("/:id", (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).send("todo not found");

  const index = todos.indexOf(todo);
  todos.splice(index, 1);
  res.send(todo);
});

//put
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex((t) => t.id === id);

  if (index === -1) return res.status(404).send("todo not found");

  const updated = {
    id,
    task: req.body.task,
    completed: req.body.completed,
  };

  todos[index] = updated;

  res.send(updated);
});

module.exports = router;
