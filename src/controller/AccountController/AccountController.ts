import * as AccountServices from "../../services/AccountServices/AccountServices" 
import { Request, Response } from "express"
import { AccountSchema } from "../../schema/AccountSchema/AcountSchema"

export const registerController = async (req: Request, res: Response) =>{
    //validation of zod input//
    const parsed = AccountSchema.safeParse(req.body)
  
    if (!parsed.success){
       return res.status(400).json(parsed.error.format())
    }

      try{
    const account = await AccountServices.register(parsed.data)
    if(account){
       return res.status(201).json({message: "register succesfully"})
    }
        return res.status(500).json({message: "faild to register"})
    }catch(error){
         return res.status(500).json({ message: "account already exsit!", error });
    }
}

export const loginController = async (req: Request, res: Response) =>{
    ///zod validation//
    const parsed = AccountSchema.safeParse(req.body)
    if(!parsed.success){
        return res.status(400).json(parsed.error.format())
    }
    
    try{
     const {account, signAccessToken, signRefreshToken} = await AccountServices.login(parsed.data)
     if(account){
        return res.status(201).json({message: "logic succesfully", account, signAccessToken, signRefreshToken} )
     }
        return res.status(500).json({messge: "Internal server error"})
    }catch(error){
            return res.status(500).json({ message: "Internal Server Error", error });
    }   
}

