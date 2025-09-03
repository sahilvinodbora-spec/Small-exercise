const express = require("express")
const app = express()
const mongoose = require("mongoose")
const Employee = require("./models/Employee")
const port = 3000

mongoose.connect('mongodb://localhost:27017/company')

app.set('view engine','ejs');

const getRamdom= (arr)=>{
    let rno = Math.floor(Math.random()*(arr.length-1))
    return arr[rno]
}

app.get("/",(req,res)=>{
    res.render('index',{foo:'FOO'});
})

app.get("/generate",async(req,res)=>{
    // delete the previous ones 
    await Employee.deleteMany({})
    // generate random data
    let randomNames=["Rohan","Sohan","Mohan","Sobhan"]
    let randomLang=["Python","js","C++","Java"]
    randomCities=["Bilaspur","Morabad","Mysore","Kolkata"]
    for(i=0; i<10 ; i++){
        let e =  await Employee.create({
            name:getRamdom(randomNames),
            salary:Math.floor(Math.random()*22000),
            language:getRamdom(randomLang),
            city:getRamdom(randomCities),
            isManager:(Math.random()>0)?true:false
        })

        console.log(e)
    }


    res.render('index',{foo:'FOO'});
})

app.listen(port,()=>{
    console.log(`app running on port ${port}`)
})  



 








