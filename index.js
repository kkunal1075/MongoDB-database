const mongoose = require("mongoose");

main()
        .then(()=>{
            console.log("coonection estsblish");
        })

        .catch((err) =>
             console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/mongosh');
}
// deifning schema
const Userschema = new mongoose.Schema({
    name:String,
    email:String,
    age:Number,
});

// creating model for schema

const  User = mongoose.model("User",Userschema);
const User1 = new  User({
      name:"adam",
      email:"adam@email",
      age:38,
});

   function Save(){
      User1.save()
     .then((res) => {
     console.log(res);
      })  
    .catch((err) =>{
        console.log(err);
       });
   }    
         
         
         
         
         
         
         

User.insertMany([{name:"eve",email:"ave@emaail",age:19},{name:"stark",age:48,email:"stark@email"},{name:"peter",email:"peter@123",age:29}]) 
                      .then((res) =>{
                        console.log(res);
                      }) 
                      .catch((err) =>{
                        console.log(err);
                      });       

  //find data in mongo read
  
  User.find()
         .then((res) =>{
            console.log(res);
         })             
         .catch((err) =>{
          console.log(err);
         });
        //  find one

 User.findOne({name:"peter"})
            .then((res) =>{
              console.log(res);
            })
            .catch((err) =>{
              console.log(err); 
            });

            // update command
 User.updateOne ({name:"stark"},{age:50})   
                  .then((res) =>{
                    console.log(res);
                  })
                  .catch((err) =>{
                    console.log(err);
                  });
   Save();               