const express = require("express");
const Router = express.Router();
const User = require("../models/UsersModel");

// Route pour créer un utilisateur
Router.post("/new-user", async (req, res) => {
    try {
        const { fullName, email, age, phoneNumber, isActive } = req.body;

        const newUser = await User.create({
            fullName,
            email,
            age,
            phoneNumber,
            isActive
        });

        return res.status(201).json({
            message: "Successfully User Creation",
            newUser
        });

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

module.exports = Router;
