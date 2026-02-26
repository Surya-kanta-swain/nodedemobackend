const express = require('express')

const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(function(req,res,next){
  console.log("Start middleware")
  next();
})
app.get('/', (req, res) => {
  res.send('Hello World')
})
app.get('/profile',(req,res)=>{
  res.send("Profile page")
})
app.get('/about',(req,res,next)=>{
  // res.send("about page")
  return next(new Error("Not implemented"));
})
app.use((err,req,res,next)=>{
  console.log(err.stack)
  res.status(500).send("Something broke")
})
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000') 
})