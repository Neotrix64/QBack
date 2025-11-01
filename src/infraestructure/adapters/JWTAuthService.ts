import jwt, { SignOptions, Secret } from "jsonwebtoken";
import { configDotenv } from "dotenv";

configDotenv();

export class JWTAuthService {
  private readonly secret: Secret;
  private readonly expiresIn: SignOptions["expiresIn"];

  constructor() {
    if (!process.env.JWT_SECRET) {
      throw new Error(
        "JWT_SECRET is not defined in the environment variables."
      );
    }
    this.secret = process.env.JWT_SECRET;
    this.expiresIn = "1d" as const;
  }

  generateToken(payload: object): string {
    const options: SignOptions = { expiresIn: this.expiresIn };
    return jwt.sign(payload, this.secret, options);
  }

  verifyToken(token: string): object | null {
    try {
      return jwt.verify(token, this.secret) as object;
    } catch {
      return null;
    }
  }
}
