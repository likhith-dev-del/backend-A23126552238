const express = require("express");
const cors = require("cors");

const loggerMiddleware = require("./middleware/loggermiddleware");

const app = express();

app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);


app.get("/" ,(req, res) =>{
    res.json({message:"backend working"});
})


let urls = [];

app.post("/shorturls",(req,res) =>{
    const {url,validity, shortcode} = req.body;

    urls.push({
        url,
        validity,
        shortcode,

    });

    res.status(201).json({
        shortLink : `http://localhost:5000/${shortcode}`,
    });
});


app.get("/shorturls/:shortcode", (req, res) => {
  const { shortcode } = req.params;

  const data = urls.find((item) => item.shortcode === shortcode);

  if (!data) {
    return res.status(404).json({
      message: "Shortcode not found",
    });
  }

  res.status(200).json(data);
});

app.listen(5000, () => {

    console.log("server running on port 5000");
});


