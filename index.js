const express = require("express")
const app = express()
const mongoose = require("mongoose")
require("dotenv").config()

let currentUser = ""
let editId = "",
  editTitle = "",
  editDescription = "";
app.set("view engine", "ejs")
app.use(express.urlencoded())

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  }
})

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  completed: {
    type: Boolean,
    default: false
  }
})

const usermodel = mongoose.model("user_collection", userSchema)
const todomodel = mongoose.model("user_todos", todoSchema)

const port = 8004

app.get("/", (req, res) => {
  res.send(
    "The server was not working because I didn't ask it to do anything, but now it is."
  )
})

app.get("/signup", (req, res) => {
  res.render("signup")
})

app.get("/login", (req, res) => {
  res.render("login")
})

app.post("/user/signup", async (req, res) => {
  try {
    const newuser = await usermodel.create(req.body)
    if (newuser) return res.redirect("/login")
    res.send("unable to signup")
  } catch (error) {
    if (error.code === 11000) {
      return res.send("user already exists")
    }
    res.send("error occurred")
  }
})

app.post("/user/login", async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.send("all fields are mandatory")
    }

    const existinguser = await usermodel.findOne({ email })
    if (!existinguser || existinguser.password !== password) {
      return res.send("invalid user credentials")
    }

    currentUser = existinguser.username
    res.redirect("/dashboard")
  } catch (error) {
    console.log(error)
  }
})

app.get("/dashboard", (req, res) => {
  if (!currentUser) return res.redirect("/login")
  res.render("dashboard", { currentUser })
})

app.get("/todo", async (req, res) => {
  try {
    const alltodo = await todomodel.find({})
    res.render("todo", { alltodo })
  } catch (error) {
    console.log(error)
  }
})

app.post("/addtodo", async (req, res) => {
  try {
    const newTodo = await todomodel.create(req.body)
    if (newTodo) return res.redirect("/todo")
    res.send("unable to add todo")
  } catch (error) {
    console.log(error)
  }
})


// app.get("/editText", (req, res) => {
//   res.render("edit", { editId, editTitle, editDescription })
// })
app.post("/edit", async (req, res) => {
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
})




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


app.post("/deletetodo/:id", async (req, res) => {
  try {
    const { id } = req.params
    const deletedTodo = await todomodel.findByIdAndDelete(id)
    if (deletedTodo) res.redirect("/todo")
  } catch (error) {
    console.log("unable to delete todo")
  }
})

app.post("/completetodo/:id", async (req, res) => {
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
})

const URI =
  process.env.MONGOURI ||
  "mongodb+srv://olaideatechsis:donotforget@cluster0.g3jcgpu.mongodb.net/firstnodeapp?appName=Cluster0"

const connect = async () => {
  try {
    const connection = await mongoose.connect(URI)
    if (connection) console.log("database connected successfully")
  } catch (error) {
    console.log(error)
  }
}

connect()

app.listen(port, () => {
  console.log(`server is running on port ${port}`)
})
