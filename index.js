const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/find",(req,res) => {
		let num = req.query.number;
		let n = parseFloat(num);
		let r = n ** 2;
		let msg = "Square = " + r;
		res.send({"msg":msg});
	});

app.listen(9211, () => {console.log("ready to serve @ 9211");});