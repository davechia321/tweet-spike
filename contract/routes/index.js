const express = require("express");
const workflowContoller = require("../controllers/workflow");
const contractController = require("../controllers/contract");
const routers = express();

routers.get("/contract/:userAddress", contractController.getContracts);
routers.post("/contract", contractController.sendInitMessage);
routers.post("/contract/message", contractController.sendMessage);

routers.post("/contract/save-result", contractController.saveResult);

routers.get("/workflow", workflowContoller.getWorkflows);
routers.get("/workflow/:id", workflowContoller.getWorkflowById);

module.exports = routers;
