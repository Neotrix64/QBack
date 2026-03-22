"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logIn = exports.CreateUser = void 0;
const User_1 = require("../../application/User");
const MongoUserRepository_1 = require("../../infraestructure/repositories/MongoUserRepository");
const BcryptPassHasher_1 = require("../../infraestructure/adapters/BcryptPassHasher");
const mongoRepo = new MongoUserRepository_1.MongoUserRepository;
const hasher = new BcryptPassHasher_1.BcryptPasswordHasher();
const userAppCasouso = new User_1.UserApplication(mongoRepo, hasher);
const CreateUser = async (req, res) => {
    try {
        const body = req.body;
        if (body.isAdmin)
            return res.status(400).json({ message: "You can't give yourself admin permissions" });
        const requiredFields = {
            name: "No Name provided",
            lastName: "No Last Name provided",
            Type_user: "No Type User provided",
            email: "No email provided",
            password: "No password provided",
            monthlyIncome: "No monthly Income provided",
        };
        for (const [field, message] of Object.entries(requiredFields)) {
            if (!body[field]) {
                return res.status(400).json({ message });
            }
        }
        const userCreated = await userAppCasouso.crear(body);
        const payload = {
            id: userCreated.id,
            name: userCreated.name,
            lastName: userCreated.lastName,
            plan: userCreated.plan
        };
        return res.status(201).json({ data: payload });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};
exports.CreateUser = CreateUser;
const logIn = async (req, res) => {
    try {
        const body = req.body;
        if (!body.email)
            return res.status(400).json({ message: "no email" });
        if (!body.password)
            return res.status(400).json({ message: "no password" });
        const token = await userAppCasouso.logearse(body.email, body.password);
        return res.status(200).json({ token: token });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Internal server error";
        return res.status(500).json({ message });
    }
};
exports.logIn = logIn;
