export interface AuthService{
    generateToken(payload: string): Promise<string>;
    verifyToken(token: string): object | null;
}