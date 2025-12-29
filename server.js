const express = require("express")
const cors = require("cors")
const routes= require("./routes/UserRoutes")


require('dotenv').config();
require('./config/db');

//app
const app = express()
const PORT = process.env.PORT || 5010.

//middlewares
app.use(cors())
app.use(express.json())


//message
app.get("/", (req, res) => {
    res.send("Hello World!")
})

//Routes
app.use("/api", routes)



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
});