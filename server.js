const express = require("express")
require('./config/database')
const userRouter = require('./routes/userRouter')
const productRouter = require('./routes/productRouter')

const PORT= process.env.PORT || 1212;

const app = express()

app.use(express.json());
app.use(userRouter);
app.use(productRouter);


app.listen(PORT, ()=> {
   console.log(`server is running on PORT: ${PORT}`)
    
})



