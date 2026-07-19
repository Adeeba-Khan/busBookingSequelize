const User = require("../models/user");

// POST /users
exports.addUser = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        const user = await User.create({
            name,
            email,
            phone
        });

        res.status(201).json({
            message: "User added successfully",
            user
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// GET /users
exports.getUsers = async (req, res) => {
    try {

        const users = await User.findAll();

        res.status(200).json(users);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};