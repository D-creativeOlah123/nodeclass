const express = require("express")
const {gettododpage, Addtodo, edittodopage,deletedTodopage,completetodopage} = require("../controller/todo.controller")
todorouter = express.Router()

todorouter.get("/todo",gettododpage)
todorouter.post("/addtodo",Addtodo)
todorouter.post("/edit",edittodopage)
todorouter.post("/deletetodo/:id",deletedTodopage)
todorouter.post("/completetodo/:id",completetodopage)



module.exports = todorouter