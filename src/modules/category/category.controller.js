
import slugify from "slugify"
import { Category } from "../../../database/models/category.model.js"
import { appError } from "../../utils/appError.js"
import { catchError } from "../../middleware/catchError.js"
import { deleteOne } from "../handlers/handlers.js"
import { ApiFeatuers } from "../../utils/apiFeatures.js"

const addCategory = catchError(async (req, res, next)=>{
       req.body.slug = slugify (req.body.name)
       req.body.image=req.file.filename
    let category = new Category(req.body)

       await category.save()
  res.json({message:"success" , category})
})

const allCategories = catchError(async (req, res, next)=>{

       let apiFeatuers = new ApiFeatuers(Category.find(), req.query)
       .pagination().fields().filter().sort().search()
     let categories = await apiFeatuers.mongooseQuery
    res.json({message:"success",page:apiFeatuers.pageNumber, categories })
})

const getCategory = catchError(async (req, res, next)=>{
                                      
    let category = await Category.findById(req.params.id)

         category || next(new appError('category not found', 404))
        !category ||  res.json({message:"success" , category})
}
)
const updateCategory = catchError(async (req, res, next)=>{
 if(req.body.slug) req.body.slug = slugify (req.body.name)   
     if(req.file) req.body.image = req.file.filename
    let category = await Category.findByIdAndUpdate(req.params.id, req.body, {new : true})

       category || next(new appError('category not found', 404))
       !category ||  res.json({message:"success" , category})
})

const deleteCategory = deleteOne(Category)



export {
   addCategory,
   allCategories,
   getCategory,
   updateCategory,
   deleteCategory

}