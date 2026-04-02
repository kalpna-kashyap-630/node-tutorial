import bcrypt from "bcrypt";
import SignupModel from "../model/Signup.js";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
    try {
        const { name, number, email, password, confirm_password } = req.body;
        console.log("user user....", req.body);

        const user = await SignupModel.findOne({ email });

        if (user) {
            return res.status(409).json({
                message: "user already exists, you can login",
                success: false
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const userModel = new SignupModel({
            name,
            number,
            email,
            password: hashedPassword,
            confirm_password
        });

        await userModel.save();

        return res.status(201).json({
            message: "Signup successfully",
            success: true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "internal server error",
            success: false
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("get email and password:", req.body);

        const user = await SignupModel.findOne({ email });
        const errorMessage = "Auth failed email or password is wrong";

        if (!user) {
            return res.status(401).json({
                message: errorMessage,
                success: false
            });
        }

        const isPassEqual = await bcrypt.compare(password, user.password);

        if (!isPassEqual) {
            return res.status(401).json({
                message: errorMessage,
                success: false
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET not defined");
        }

        const jwtToken = jwt.sign(
            { email: user.email, _id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "24h" }
        );

        return res.status(200).json({
            message: "Login successfully",
            success: true,
            jwtToken,
            email: user.email,
            name: user.name
        });

    } catch (error) {
        console.log("login error:", error);
        return res.status(500).json({
            message: "internal server error",
            success: false
        });
    }
};
