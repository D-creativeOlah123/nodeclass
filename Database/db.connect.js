const mongoose = require("mongoose")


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

module.exports = connect

