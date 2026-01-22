import jwt from "jsonwebtoken";
export function generateToken(payload: { userId: string }) {
  return jwt.sign(payload, process.env.ACCESS_TOKEN as string, { expiresIn: "1d" });
}
export function verifyToken(token:string)
{
    return jwt.verify(token,process.env.ACCESS_TOKEN as string);

}