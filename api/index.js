import express from "express"
import dotenv from "dotenv"
dotenv.config()
import cors from "cors"
import connectDb from "../config/Db.js"
import Users from "../models/Users.js"




const app = express()
app.use(express.json())
app.use(cors())

connectDb()



const PORT = process.env.PORT

app.get("/",(req,res)=>{
    res.json({message: "server is start"})
})


app.get("/users", async (req,res)=>{
    const data = await Users.find()
    res.json(data)
})

app.post("/users", async (req,res)=>{
    const {name ,designation, about ,yearOfExperience ,location } = req.body
      
     const users = new Users({
        name,
        designation,
        about,
        yearOfExperience,
        location

    })

    await users.save()
    res.json({message: "user data save successfully", data: users})

})

app.put("/users/:id",async (req,res)=>{
    const id = req.params.id
    const updateItem = await Users.findByIdAndUpdate(id, req.body,{
        new: true
    })

    if(!updateItem){
        res.json({message: "user is not found"})
    }
    {
        res.json({message: "User updated",
            data: updateItem
        })
    }
})


app.delete("/users/:id", async (req,res)=>{
     const id = req.params.id
    const deleteItem = await Users.findByIdAndDelete(id)

    if(!deleteItem){
        res.json({message: `${id} is not found`})
    }
    {
        res.json({message: `${id} is deleted `})
    }
})


app.listen(PORT ,()=>{
    console.log("server is start port on 5000")
})