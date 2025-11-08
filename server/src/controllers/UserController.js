import User from "../models/User.js";
import bcrypt from 'bcrypt';

export const registerUser = async (req, res) => {
    try {
        const { name, email, mobile, password } = req.body;
        if (!name || !email || !mobile || !password) {
            return res.status(400).json({ message: "All fields are required." });
        }
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"Email already Exist"})
        }
        const hashpassword=await bcrypt.hash(password,20);
        const user = new User({
            name,
            email,
            mobile,
            password:hashpassword
        });
        await user.save();
        res.status(201).json({ message: "User registered successfully." });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error." });
        
    }
}