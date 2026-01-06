import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import User from "../models/User.js";

dotenv.config();

// Email Transporter
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.Gmail,
        pass: process.env.Password
    }
});

// Helper: Send OTP via Email
const sendOTP = async (email, otp) => {
    const subject = "Your OTP for Verification";
    const name = email.split("@")[0];

    const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>OTP Verification</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                background-color: #f4f4f4;
            }
            .container {
                background-color: white;
                padding: 20px;
                border-radius: 8px;
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                text-align: center;
            }
            .otp {
                font-size: 24px;
                font-weight: bold;
                color: #7b68ee;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>OTP Verification</h1>
            <p>Hello <strong>${name}</strong>, your OTP for verification is:</p>
            <p class="otp">${otp}</p>
        </div>
    </body>
    </html>`;

    await transporter.sendMail({
        from: process.env.Gmail,
        to: email,
        subject,
        html
    });
};

// Register User
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiry = new Date(Date.now() + 10 * 60000); // 10 minutes

        const newUser = new User({ 
            name,
            email, 
            password: hashedPassword, 
            otp, 
            otpExpiry 
        });
        await newUser.save();

        await sendOTP(email, otp);

        // Generate Activation Token
        const activationToken = jwt.sign(
            { email, otp },
            process.env.Activation_Secret,
            { expiresIn: "10m" }
        );

        res.status(201).json({ 
            message: "OTP sent to your mail",
            activationToken
        });

    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// Verify OTP
export const verifyOTP = async (req, res) => {
    try {
        const { activationToken, otp } = req.body;

        if (!activationToken || !otp) {
            return res.status(400).json({ message: "Activation token and OTP are required" });
        }

        // Decode the activation token
        let decoded;
        try {
            decoded = jwt.verify(activationToken, process.env.Activation_Secret);
        } catch (err) {
            return res.status(400).json({ message: "Invalid or expired activation token" });
        }

        const { email, otp: storedOtp } = decoded;

        // Find user by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }
        if (user.isVerified) {
            return res.status(400).json({ message: "User already verified" });
        }

        // Validate OTP
        if (String(storedOtp) !== String(otp) || new Date(user.otpExpiry).getTime() < Date.now()) {
            return res.status(400).json({ message: "Invalid or expired OTP" });
        }

        // Mark user as verified
        user.isVerified = true;
        user.otp = null;
        user.otpExpiry = null;
        await user.save();

        res.status(200).json({ message: "Email verified successfully" });

    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// Login User
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }
        if (!user.isVerified) {
            return res.status(400).json({ message: "Please verify your email first" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        res.status(200).json({
            success: true,
            message: "Login successful",
            userId: user._id,
            user: {
                id: user._id,
                email: user.email
            }
        });

    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

// Get User Profile
export const getProfile = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId)
            .select('-password -otp -otpExpiry');

        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: "User not found" 
            });
        }

        res.status(200).json({
            success: true,
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
                isVerified: user.isVerified,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt
            }
        });

    } catch (err) {
        res.status(500).json({ 
            success: false, 
            message: "Error fetching profile", 
            error: err.message 
        });
    }
};
