const { error } = require("console");
const mysql2=require("mysql2");
const db=mysql2.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"imageupload"
});

db.connect((error)=>{
    if(error){
        console.log("database is not connected");
    }
    else{
        console.log("database is connected");
    }
});
module.exports=db;