const express = require('express')
require('dotenv').config()
const app = express()
const port = 200

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get("/snehal",(req,res)=>{
    res.send("hello snehal");
})

app.listen(process.env.PORT || port, () => {
  console.log(`Example app listening on port ${port}`)
})