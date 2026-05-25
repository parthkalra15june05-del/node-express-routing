const express = require('express');
const path = require("path");
const indexRouter = require("./routes/indexRouter");

const app = express();


const PORT = 3000;
app.set("view engine","ejs");

// Middleware
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, "public")));

app.use('/',indexRouter);

app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`);
})