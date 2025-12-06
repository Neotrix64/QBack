import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { configDotenv } from "dotenv";

configDotenv();

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        isAdmin: boolean
      };
    }
  }
}

export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  try {
    // Obtener el token del header Authorization
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({
        error: 'Non existent token'
      });
    }

    const token = authHeader.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        error: 'invalid token format'
      });
    }

    // Verificar el token
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error(
        "JWT_SECRET is not defined in the environment variables."
      );
    }
    const decoded = jwt.verify(token, secret) as any;
    
    // Agregar los datos del usuario al request
    req.user = {
      id: decoded.id,
      email: decoded.email,
      isAdmin: decoded.isAdmin
    };
    
    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({
        error: 'Token expired'
      });
    }
    
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({
        error: 'Token invalid'
      });
    }
    
    return res.status(500).json({
      error: 'Error in token verification'
    });
  }
};


//ESTE CONTROLADOR LO TERMINARE DE IMPLEMENTAR EN VERSIONES FUTURAS

export const verifyAdmin = (req: Request, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json({
      error: 'No autenticado'
    });
  }

  const isAdmin = req.user.isAdmin;
  
  if (!isAdmin) {
    return res.status(403).json({
      error: 'No tienes permisos de administrador'
    });
  }
  
  next();
};