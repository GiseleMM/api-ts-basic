import type { Request, Response, NextFunction } from "express";
import { User } from "../models/user.model.js";
import { BadRequestError } from "../errors/bad-request.error.js";
import { NotFoundError } from "../errors/not-found.error.js";
import { UnauthorizationError } from "../errors/unauthorization.error.js";
import { compareHash, generateHash } from "../utils/bcrypt-custom.js";
import { generateToken } from "../utils/jwt-custom.js";
import { UserResponseDto } from "../dtos/user-response.dto.js";

export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    console.log("register controller")
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      // to do erro handler global and sub error
      // res.status(400).json({ok:false,msg:"Bad request, all fields are required"})
      throw new BadRequestError(" All field are required");
    }
    const existing = await User.findOne({ where: { email: email } });
    if (existing) {
      // res.status(400).json({ok:false,msg:"Bad request, email already register"});
      throw new BadRequestError("Email already register",409);
    }

    // const passwordHash = await bcrypt.hash(password, 10);
    const passwordHash= await generateHash(password);
    console.log("password hashed",passwordHash);

    const user = await User.create({ email, password: passwordHash, name });
    console.log("user create in db ", user);

    const dto=new UserResponseDto(user);
    // const { password: p, ...userWithoutPassword } = user; //dto responseuser

    // const token = jwt.sign(
    //   { userId: user.id },
    //   process.env.ACCESS_TOKEN as string,
    //   { expiresIn: "1d" },
    // );
    const token= generateToken({userId:user.id});

    return res.status(201).json({
      ok: true,
      msg: "create resource",
      data: dto,
      token: token,
    });

  } catch (error) {
    next(error);
  }
}
export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    console.log("login controlller");
    const { email, password } = req.body;
    if (!email || !password) {
      // to do erro handler global and sub error
      // res.status(400).json({ok:false,msg:"Bad request, all fields are required"})
      throw new BadRequestError(" All field are required");
    }
    const existing = await User.findOne({ where: { email: email } });
    if (!existing) {
      // res.status(400).json({ok:false,msg:"Bad request, email already register"});
      throw new NotFoundError("user not found");
    }

    // const passwordVerify = await bcrypt.compare(password, existing.password);
    const passwordVerify=await compareHash(password,existing.password);
    if (!passwordVerify) throw new UnauthorizationError();

    const dto= new UserResponseDto(existing);
    // const { password: p, ...userWithoutPassword } = existing;

    // const token = jwt.sign(
    //   { userId: existing.id },
    //   process.env.ACCESS_TOKEN as string,
    //   {
    //     expiresIn: "1d",
    //   },
    // );
    const token =generateToken({userId:existing.id});

    return res.status(201).json({
      ok: true,
      msg: "login successfully",
      data: dto,
      token: token,
    });
  } catch (error) {
    next(error);
  }
}
export async function logout(req: Request, res: Response, next: NextFunction) {}
