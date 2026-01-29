const {log} = require ("console")
const express = require("express")
const app = express()
const mongoose = require("mongoose")
require("dotenv").config()
const connect = require("./Database/db.connect") 
app.use(express.json())


const todorouter = require("./Route/todo.route")


app.set("view engine", "ejs")
app.use(express.urlencoded())
app.use("/", todorouter)


let currentUser = ""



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


const usermodel = mongoose.model("user_collection", userSchema)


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

connect()
app.listen(port, () => {
  console.log(`server is running on port ${port}`)
})


