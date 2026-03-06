const express = require("express");
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));

// GET Request - Show Survey Form
app.get("/", (req, res) => {
res.send(`
<!DOCTYPE html>
<html>
<head>
<title>Customer Survey</title>

<style>
body{
    font-family: Arial;
    background:#f2f2f2;
    text-align:center;
}

form{
    background:white;
    padding:20px;
    width:300px;
    margin:auto;
    border-radius:10px;
    box-shadow:0px 0px 10px gray;
}

input,select,textarea{
    width:90%;
    padding:8px;
    margin:5px;
}

button{
    padding:10px;
    background:blue;
    color:white;
    border:none;
    border-radius:5px;
}
</style>

</head>

<body>

<h2>Customer Survey Form</h2>

<form action="/submit" method="POST">

<label>Name</label><br>
<input type="text" name="name" required><br>

<label>Email</label><br>
<input type="email" name="email" required><br>

<label>Rate our Service</label><br>
<select name="rating">
<option>Excellent</option>
<option>Good</option>
<option>Average</option>
<option>Poor</option>
</select><br>

<label>Feedback</label><br>
<textarea name="feedback"></textarea><br>

<button type="submit">Submit</button>

</form>

</body>
</html>
`);
});

// POST Request - Handle Form Data
app.post("/submit", (req, res) => {

const { name, email, rating, feedback } = req.body;

res.send(`
<h2>Thank You for Your Feedback!</h2>

<p><b>Name:</b> ${name}</p>
<p><b>Email:</b> ${email}</p>
<p><b>Rating:</b> ${rating}</p>
<p><b>Feedback:</b> ${feedback}</p>

<a href="/">Go Back</a>
`);

});

// Start Server
app.listen(port, () => {
console.log("Server running at http://localhost:3000");
});