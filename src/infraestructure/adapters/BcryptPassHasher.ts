import bcrypt from 'bcrypt';
import { IPasswordHasher } from '../../domain/ports/IPasswordHasher';

export class BcryptPasswordHasher implements IPasswordHasher {  // 👈 Debe tener 'export'
  private readonly saltRounds = 10;

  async hash(password: string): Promise<string> {
    return bcrypt.hash(password, this.saltRounds);
  }

  async compare(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}