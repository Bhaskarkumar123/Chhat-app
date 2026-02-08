import User from "../Models/userModels.js";
import bcrypt from "bcryptjs";
import jwtToken from "../utils/jwtwebToken.js";

const userRegister = async (req, res) => {
    try {
        const { fullname, username, email, gender, password, profilepic } = req.body;
        const user = await User.findOne({ $or: [{ username }, { email }] });       //User.findOne({ username, email });
        if (user) return res.status(400).send({ success: false, message: "userName or Email Already Exist" });
        const hashPassword = bcrypt.hashSync(password, 10);
        const profileBoy = profilepic || `https://avatar.iran.liara.run/public/boy?username=${username}`;
        const profileGirl = profilepic || `https://avatar.iran.liara.run/public/girl?username=${username}`;

        const newUser = new User({
            fullname,
            username,
            email,
            password: hashPassword,
            gender,
            profilepic: gender === "male" ? profileBoy : profileGirl
        });

        if (newUser) {
            await newUser.save();
            jwtToken(newUser._id, res);
        } else {
            res.status(500).send({ success: false, message: "Invalid user Data" });
        }

        res.status(201).send({
            _id: newUser._id,
            fullname: newUser.fullname,
            username: newUser.username,
            profilepic: newUser.profilepic,
            email: newUser.email,
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            message: error.message
        });
        console.log(error);
    }
};

const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email })
        if (!user) return res.status(400).send({ success: false, message: "Email doesn't exist. Please register." });
        const comparePass = bcrypt.compareSync(password, user.password || "");
        if (!comparePass) return res.status(400).send({ success: false, message: "Email or Password doesn't match." });

        jwtToken(user._id, res);

        res.status(200).send({
            _id: user._id,
            fullname: user.fullname,
            username: user.username,
            profilepic: user.profilepic,
            email: user.email,
            message: "Successfully logged in."
        })
    }
    catch (error) {
        res.status(500).send({
            success: false,
            message: error.message || "Internal server error"
        });
        console.log(error);
    }
}

const userLogOut= async (req, res) => {
    try{
        res.cookie("jwt", '',{
            maxAge:0
        })
        res.status(200).send({ success:true ,message:"User LogOut"})
    }
    catch(error) {
        res.status(500).send({
            success: false,
            message: error
        });
        console.log(error);
    }
}

export { userRegister, userLogin, userLogOut };
