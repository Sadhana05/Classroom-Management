import sendMail from "../middlewares/sendMail.js";

const sendOTP = async (email, otp) => {
    const subject = "Your OTP for Verification";
    const data = {
        name: email.split("@")[0], // Extracting name from email (or replace with user name)
        otp
    };

    await sendMail(email, subject, data);
};

export default sendOTP;
