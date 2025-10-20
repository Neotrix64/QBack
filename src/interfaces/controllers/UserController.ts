import { Request, Response } from "express";
import { UserApplication } from "../../application/user/User";
import { MongoUserRepository } from "../../infraestructure/repositories/MongoUserRepository";
import { UserDto } from "../../domain/models/UserDto";
import { BcryptPasswordHasher } from "../../infraestructure/adapters/BcryptPassHasher"

const mongoRepo = new MongoUserRepository;
const hasher = new BcryptPasswordHasher();
const userAppCasouso = new UserApplication(mongoRepo, hasher);

    // name: string;
    // middleName?: string;
    // lastName: string;
    // secondLastName?: string;
    // email: string;
    // password: string,
    // monthlyIncome: string,
    // cargo?: string,
    // transactions?: string[],  // Referencia a transaction
    // plan: string
    // createdAt?: Date;
    // updatedAt?: Date;
    // isActive: string,

export const CreateUser = async (req: Request, res: Response) =>{
    try{
        const body: UserDto = req.body;

        if(!body.name){
            return res.status(404).json({message: "No Name Provided"});
        }

        if(!body.lastName){
            return res.status(404).json({message: "No second name provided"});
        }

        if(!body.email){
            return res.status(404).json({message: "No email provided"});
        }


        if(!body.password){
            return res.status(404).json({message: "No password provided"});
        }

        if(!body.monthlyIncome){
            return res.status(404).json({message: "No mensual gain provided"});
        }

        const userCreated = await userAppCasouso.crear(body);
        return res.status(201).json({message: "User Created succesfully"});
    } catch(error){
        return res.status(500).json({message: error})
    }
}