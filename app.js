const fs = require("fs");
const path = require("path");
const rootDir = require("./util/path-util");
const bodyParser = require("body-parser");
const express = require("express");
const storeRouter = require("./router/storeRouter");
const { hostRouter } = require("./router/hostRouter");
const errorController = require('./controllers/errorController')
const app = express();
app.set('view engine', 'ejs');
app.set('views', 'views');

app.use(express.static(path.join(rootDir, "public")));
app.use(bodyParser.urlencoded({ urlencoded: true }));
app.use("/host", hostRouter);
app.use(storeRouter);
app.use(errorController.get404);
const PORT = 233;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});