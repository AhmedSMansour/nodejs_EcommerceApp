
import { User } from "../../database/models/user.model.js"
import { appError } from "../utils/appError.js"


export const checkEmail = async(req,res,next)=>{    
 let isFound=await User.findOne({email: req.body.email})
 if(isFound) return next(new appError("email already existes. ",409))
   
   next()
}