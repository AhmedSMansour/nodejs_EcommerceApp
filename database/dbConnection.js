
import { connect } from "mongoose";

 export const dbconn = connect('mongodb+srv://nodec42:PmjoTvbiuqyUWppL@cluster0.txqzhzs.mongodb.net/e-commerce1')
 .then(()=>{
           console.log('database connected successfully.');

 }).catch(()=>{
           console.log('database connected error.');                           
 })



 