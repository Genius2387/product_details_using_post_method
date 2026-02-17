const express = require('express')
const app = express()
const path = require('path');
//static file serve
// app.use(express.static('public/'))
//url-to handle url
var url = require('url')

app.get('/', (req, res) => {
    res.render('home.ejs')
})

app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.render("home");
});

app.post("/product-details", (req, res) => {
  const productData = req.body;
  res.render("product-details", { product: productData });
});

//fallback routing
app.use((req, res) => {
    res.send("<h1>404 Page Not Found</h1>")
})

const HOST = '127.0.0.1'
const PORT = 3000
app.listen(PORT, HOST, () => {
    console.log(`server is run on http://${HOST}:${PORT}`);

})