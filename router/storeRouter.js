const path = require('path')
const storeController = require('../controllers/storeController')
const rootDir = require('../util/path-util')
const express = require('express')
const storeRouter = express.Router();
storeRouter.get("/", storeController.getIndex)
storeRouter.get("/homes", storeController.getHome)
storeRouter.get("/homes/:homeId", storeController.getHomeDetail)
storeRouter.get("/favourites", storeController.getFavourites)
storeRouter.post("/favourites", storeController.postAddFavourites)
storeRouter.post("/favourites/delete/:homeId", storeController.postRemoveFavourite)
module.exports = storeRouter;