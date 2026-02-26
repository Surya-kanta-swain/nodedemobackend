const fs=require('fs');
// fs.writeFile('hee.txt',"hii im surya",function (err) {
//     if(err)console.log(err);
//     else console.log("done");
//      })
// fs.appendFile('hee.txt',"good morning",function(err){
//     if(err)console.log(err);
//     else console.log("done");
// })
function callback(err,data){
    if(err)console.log(err);
  else console.log(data.toString());
}
// fs.rename('hee.txt','heelo.txt',function(err){
//      if(err)console.log(err);
//     else console.log("done");
// })
// fs.copyFile('heelo.txt','./Copy/surya.txt',callback)


// fs.unlink('./Copy/surya.txt',callback)

//fs.rmdir('./Copy',callback)
fs.readFile('hee.txt',callback)