
import slugify from "slugify"
import { appError } from "../../utils/appError.js"
import { catchError } from "../../middleware/catchError.js"
import { deleteOne } from "../handlers/handlers.js"
import { Review } from "../../../database/models/review.model.js"


const addReview = catchError(async (req, res, next)=>{
      req.body.user = req.user._id
      let isExist = await Review.findOne({user:req.user._id , product:req.body.product})
      if(isExist) return next(new appError('you created before',409))

    let review = new Review(req.body)
       await review.save()
  res.json({message:"success" , review})
})

const allReviews = catchError(async (req, res, next)=>{
                                      
    let reviews = await Review.find()
  res.json({message:"success" , reviews})
})

const getReview = catchError(async (req, res, next)=>{
                                      
    let review = await Review.findById(req.params.id)

         review || next(new appError('Review not found', 404))
        !review ||  res.json({message:"success" , review})
}
)
const updateReview = catchError(async (req, res, next)=>{
                    
    let review = await Review.findOneAndUpdate({_id:req.params.id , user:req.user._id}, req.body, {new : true})

       review || next(new appError('Review not found or you are created it', 404))
       !review ||  res.json({message:"success" , review})
})

const deleteReview = deleteOne(Review)



export {
   addReview,
   allReviews,
   getReview,
   updateReview,
   deleteReview

}