import mongoose from "mongoose";

const usersSchema = new mongoose.Schema(
    {
        name:{
            type: String,
            require: true
        },
        designation:{
            type: String,
            require: true
        },
        about:{
            type: String,
            require: true
        },
        yearOfExperience: {
            type: Number,
            required: true
        },

        location:{
            type: String,
            require: true
        }

    },
    {
        timeStamp: true
    }
)

export default mongoose.model("Users", usersSchema)