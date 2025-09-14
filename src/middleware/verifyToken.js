
import jwt, { decode } from "jsonwebtoken"

export const verifyToken = async(req, res ,next)=>{
    let {token} = req.headers
         jwt.verify(token,'myNameIsHamboozo',async (err , decoded)=>{
           if(err) return res.status(401).json({Message:" invalid token ", err})

               req.user = decoded

       next()
 
    })
}