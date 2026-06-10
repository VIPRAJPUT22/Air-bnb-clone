const path = require('path')
const rootDir = require('../util/path-util')
const express = require('express');
const hostRouter = express.Router();
hostController = require('../controllers/hostController')

hostRouter.post("/add-home", hostController.postAddHome)


hostRouter.get("/add-home", hostController.getAddHome)
hostRouter.get("/host-homes", hostController.getHostHomes)
hostRouter.get("/edit-home/:homeId", hostController.getEditHome)
hostRouter.post("/edit-home", hostController.postEditHome)
hostRouter.post("/delete-home/:homeId", hostController.postDeleteHome)

exports.hostRouter = hostRouter;