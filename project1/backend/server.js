import express from "express";
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.post("/create", (req, res) => {
    const { name, admno, rollno, email } = req.body;
    console.log(name,admno,rollno,email);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});




