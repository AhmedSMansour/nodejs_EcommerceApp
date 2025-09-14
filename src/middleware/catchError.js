
import { appError } from "../utils/appError.js"


export function catchError(callback){
    return (req, res, next)=>{
     callback(req, res, next).catch(err=>{
            
            next(new appError(err , 500))
       })

    }
}