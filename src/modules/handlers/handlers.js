
import { catchError } from "../../middleware/catchError.js"
import { appError } from "../../utils/appError.js"


export const deleteOne = (mpdel)=>{
           
      return catchError(async (req, res, next)=>{
                                             
       let document = await mpdel.findByIdAndDelete(req.params.id)
        document || next(new appError('document not found', 404))
       !document ||  res.json({message:"success" , document})
       })
}