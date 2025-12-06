import { Request, Response } from "express";
import { UserApplication } from "../../application/User";
import { MongoUserRepository } from "../../infraestructure/repositories/MongoUserRepository";
import { User } from "../../domain/models/User";
import { BcryptPasswordHasher } from "../../infraestructure/adapters/BcryptPassHasher"

const mongoRepo = new MongoUserRepository;
const hasher = new BcryptPasswordHasher();
const userAppCasouso = new UserApplication(mongoRepo, hasher);


export const CreateUser = async (req: Request, res: Response) =>{
    try {
      const body: User = req.body;

      if(body.isAdmin) return res.status(400).json({ message: "You can't give yourself admin permissions" });

      const requiredFields = {
            name: "No Name provided",
            lastName: "No Last Name provided",
            Type_user: "No Type User provided",
            email: "No email provided",
            password: "No password provided",
            monthlyIncome: "No monthly Income provided",
          };
      
          for (const [field, message] of Object.entries(requiredFields)) {
            if (!body[field as keyof User]) {
              return res.status(400).json({ message });
            }
          }


      const userCreated = await userAppCasouso.crear(body);
      const payload = {
        id: userCreated.id,
        name: userCreated.name,
        lastName: userCreated.lastName,
        plan: userCreated.plan
      }
      return res.status(201).json({ data: payload });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Internal server error";
      return res.status(500).json({ message });
    }
}

export const logIn = async (req: Request, res: Response) => {
  try {
    const body: User = req.body;

    if(!body.email) return res.status(400).json({message: "no email"});
    if(!body.password) return res.status(400).json({message: "no password"});

    const token = await userAppCasouso.logearse(body.email, body.password);

    return res.status(200).json({token: token});

  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Internal server error";
      return res.status(500).json({ message });
  }
};