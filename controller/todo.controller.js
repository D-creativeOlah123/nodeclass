const todomodel = require("../model/todo.model")

// app.get(, async (req, res) => {

// })
const gettododpage = async(req, res) =>{
     try {
    const alltodo = await todomodel.find({})
    res.render("todo", { alltodo })
  } catch (error) {
    console.log(error)
  }
}



// app.post("/addtodo", async (req, res) => {
//   try {
//     const newTodo = await todomodel.create(req.body)
//     if (newTodo) return res.redirect("/todo")
//     res.send("unable to add todo")
//   } catch (error) {
//     console.log(error)
//   }
// })

const Addtodo = async (req, res)=> {
     try {
    const newTodo = await todomodel.create(req.body)
    if (newTodo) return res.redirect("/todo")
    res.send("unable to add todo")
  } catch (error) {
    console.log(error)
  }

}


// app.get("/editText", (req, res) => {
//   res.render("edit", { editId, editTitle, editDescription })
// })
// app.post("/edit", async (req, res) => {
//   try {
//     console.log(req.body)

//     const { id, title, description} = req.body

//     await todomodel.findByIdAndUpdate(
//       id,
//       { title, description }
//     )

//     console.log("updated successfully")
//     res.redirect("/todo")
//   } catch (error) {
//     console.log(error)
//     res.send("Error updating record")
//   }
// })


const edittodopage = async (req, res)=>{

    try {
    console.log(req.body)

    const { id, title, description} = req.body

    await todomodel.findByIdAndUpdate(
      id,
      { title, description }
    )

    console.log("updated successfully")
    res.redirect("/todo")
  } catch (error) {
    console.log(error)
    res.send("Error updating record")
  }
}

// app.post("/edittodo/:id", async (req, res) => {
//   const { id } = req.params
//   const { newTitle, newDescription } = req.body

//   try {
//     const update = await todomodel.findByIdAndUpdate(id, 
//       {title: newTitle, description: newDescription},
//       {new: true}
//     )
//     if (!update) {
//       return res.send("Error")
//     }
//     res.redirect("/todo")
//   } catch (error) {
//     console.log(error);
    
//   }
// })



// app.post("/edittodo/:id/:title/:description", async (req, res) => {
  
//   const { id, title, description } = req.params;

//   editId = id;
//   editTitle = title;
//   editDescription = description;

//   res.redirect("/editText")
// })

// POST route to update todo
// app.post("/edittodo/:id", async (req, res) => {
//   const { id } = req.params
//   try {
//     const { title, description } = req.body
//     const updatedTodo = await todomodel.findByIdAndUpdate(
//       id,
//       { title, description },
//       { new: true }
//     )
//     if (updatedTodo) return res.redirect("/todo")
//     res.send("Unable to update todo")
//   } catch (error) {
//     console.log(error)
//   }
// })


// app.post("/deletetodo/:id", async (req, res) => {
//   try {
//     const { id } = req.params
//     const deletedTodo = await todomodel.findByIdAndDelete(id)
//     if (deletedTodo) res.redirect("/todo")
//   } catch (error) {
//     console.log("unable to delete todo")
//   }
// })

const deletedTodopage = async (req, res) =>{
     try {
    const { id } = req.params
    const deletedTodo = await todomodel.findByIdAndDelete(id)
    if (deletedTodo) res.redirect("/todo")
  } catch (error) {
    console.log("unable to delete todo")
  }

}

// app.post("/completetodo/:id", async (req, res) => {
//   try {
//     const { id } = req.params
//     const { check } = req.body
//     if (check === "false") {
//       await todomodel.findByIdAndUpdate(id, { completed: true })
//     } else {
//       await todomodel.findByIdAndUpdate(id, { completed: false })
//     }
//     res.redirect("/todo")
//   } catch (error) {
//     console.log(error)
//   }
// })

const completetodopage = async (req, res)=>{
     try {
    const { id } = req.params
    const { check } = req.body
    if (check === "false") {
      await todomodel.findByIdAndUpdate(id, { completed: true })
    } else {
      await todomodel.findByIdAndUpdate(id, { completed: false })
    }
    res.redirect("/todo")
  } catch (error) {
    console.log(error)
  }

    
}

module.exports = {gettododpage,Addtodo, edittodopage, deletedTodopage, completetodopage}