const { contractWorkflow } = require("../config");
const { workflowService } = require("../services");

const workflowContoller = {
    initConfig: async () => { 
        await workflowService.add(contractWorkflow);
    },
    getWorkflows: async (req, res) => {
        const result = await workflowService.gets();
        res.json(result);
    },
    getWorkflowById: async (req, res) => {
        const { id } = req.params;
        const result = await workflowService.getById(id);
        res.json(result);
    }
}

module.exports = workflowContoller;