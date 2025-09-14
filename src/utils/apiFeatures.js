

export class ApiFeatuers{
      constructor(mongooseQuery, searchQuery) {
          this.mongooseQuery = mongooseQuery;
          this.searchQuery = searchQuery
   }

   pagination() {
     let pageNumber = this.searchQuery.page * 1 || 1
     if(this.searchQuery.page < 0) pageNumber = 1
     const limit = 2
     let skip =( pageNumber - 1) * limit  
     this.pageNumber = pageNumber
     this.mongooseQuery.skip(skip).limit(limit)   
         return this                           
   }

   filter() {
   let filiterObj = structuredClone(this.searchQuery)
     filiterObj = JSON.stringify(filiterObj)
     filiterObj = filiterObj.replace(/(gt|gte|lt|lte)/g , value => "$" + value)
     filiterObj = JSON.parse(filiterObj)

     let excludedFieldes = ['page','sort','fildes','search']
     excludedFieldes.forEach(val => {
           delete filiterObj[val]                       
     })
    this.mongooseQuery.find(filiterObj)
         return this
   }

   sort() {
      if(this.searchQuery.sort){ 
         let sortedBy = this.searchQuery.sort.split(',').join(' ')
         console.log(sortedBy);
        this.mongooseQuery.sort(sortedBy)
     }        
          return this                
   }

   fields() {
        if(this.searchQuery.fields){ 
         let selectedFieldes = this.searchQuery.fields.split(',').join(' ')
         console.log(selectedFieldes);
        this.mongooseQuery.select(selectedFieldes)
     }
          return this
   }

   search() {
    if(this.searchQuery.search){ 
             this.mongooseQuery.find(
             {
                $or:[
    
               {title: {$regex :this.searchQuery.search, $options:'i'}},
               {description: {$regex :this.searchQuery.search, $options:'i'}}
    
                  ]
                }
             )
        }
           return this
   }
}
