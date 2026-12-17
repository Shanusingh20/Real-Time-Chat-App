import { User } from "../models/userModel.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

//UI Auatar logic
const getAvatarUrl = (fullName, gender) => {
    const encodedName = encodeURIComponent(fullName.trim());
    const normalizeGender = gender?.toLowerCase();
    const bgColor = normalizeGender === "male" ? "0D8ABC" : "E91E63";
    return `https://ui-avatars.com/api/?name=${encodedName}&background=${bgColor}&color=fff&rounded=true&size=128`;
}
//Business Logic
export const register = async(req, res) => {
    try {
        const {fullName, username, password, confirmPassword, gender} = req.body;
        if(!fullName || !username || !password || !confirmPassword || !gender){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if(password !== confirmPassword){
            return res.status(400).json({
                success: false,
                message: "Password not matched"
            });
        }

        const user = await User.findOne({username});
        if(user){
            return res.status(400).json({
                success: false,
                message: "username already exist"
            });
        }
        //bcrypt.js --> To make the passwword hashed
        const hashedPassword = await bcrypt.hash(password, 10);
        //profilephoto
        const profilePhoto = getAvatarUrl(fullName, gender);
        
        await User.create({
            fullName,
            username,
            password: hashedPassword,
            profilePhoto,
            gender
        })

        return res.status(201).json({
            success: true,
            message: "Account created successfully"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const login = async (req, res) => {
    try {
        const {username, password} = req.body;
        if(!username || !password){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        };
        const user = await User.findOne({username});
        if(!user){
            return res.status(400).json({
                message: "Incorrect username or password",
                success: false
            });
        };
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if(!isPasswordMatch){
            return res.status(400).json({
                message: "Incorrect username or password",
                success: false
            });
        };
        //profile photo
        let profilePhoto = user.profilePhoto;
        if(!profilePhoto){
            profilePhoto = getAvatarUrl(user.fullName, user.gender);
            user.profilePhoto = profilePhoto;
            await user.save();
        }
        const tokenData = {
            userId: user._id,
        }
        const token = await jwt.sign(tokenData, process.env.JWT_SECRET_KEY, {expiresIn: '1d'});

        return res.status(200).cookie("token", token, {maxAge:1*24*60*60*1000, httpOnly: true, sameSite: 'strict'}).json({
            _id: user._id,
            username: user.username,
            fullName:user.fullName,
            profilePhoto
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const logout = async (req, res) => {
    try {
        return res.status(200).cookie("token", "", {maxAge: 0}).json({
            message: "Logged out successfully"
        })
    } catch (error) {
        return res.status(500).json({message: "Internal server error", success:false});
    }
};

export const getOtherUsers = async(req, res) => {
    try {
        const loggedInUserId = req.id;
        const otherUsers = await User.find({_id: {$ne: loggedInUserId}}).select("-password");
        return res.status(200).json(otherUsers)
    } catch (error) {
        return res.status(500).json({message: "Internal server error"});
    }
};

export const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            user
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};