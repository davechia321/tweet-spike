const { workflowsDA } = require("../data-access");

const workflowService = {
    add: async (data) => {
        await workflowsDA.create(data);
    },
    gets: async () => {
        const result = await workflowsDA.find({});
        return result;
    },
    getById: async (id) => {
        const result = await workflowsDA.findOne({ id: id });
        return result;
    },
    update: async (id, data) => {
        const result = await workflowsDA.update({ id: id }, data);
        return result;
    }
}

module.exports = workflowService;