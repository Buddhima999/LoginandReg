import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 3
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address.']
    },
    mobile: {
        type: String,
        required: true,
        match: /^[0-9]{10}$/, 
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    }
},{timestamps: true});

export default mongoose.model("User", userSchema);