const express = require('express');

const app = express();

const PORT = 9999;

// req, res handler
app.use("/", (req, res) => {
   res.send("Hello form the server")
})

app.use("/test", (req, res) => {
    res.send("Hello ffrom the test URL")
})


app.listen(PORT, () => {
    console.log("running")
})