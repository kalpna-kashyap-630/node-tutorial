import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("Home Page");
});

app.get("/users", (req, res) => {
    res.send("users page");
});

app.get("/error", (req, res,next) => {
    const error = new Error('')
    error.status=404;
    next(error)
    
});

function errorHandling(error,req,res,next){
    res.status(error.status || 500).send("try after sometime")
}

app.use(errorHandling)
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
