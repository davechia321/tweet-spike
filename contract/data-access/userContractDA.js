const BaseDataAccess = require("./baseDataAccess");

class UserContractDA extends BaseDataAccess {
    constructor(model) {
        super(model);
    }
    async addMessage(data) {
        const { _id, stepId, message } = data;
        const userContract = await this.findOne({ _id: _id });
        userContract.steps[stepId].history.push(message);
        const result = await this.update({ _id: _id }, userContract);
        return result;
    }
    async saveResult(data) {
        const { _id, stepId, content } = data;
        const userContract = await this.findOne({ _id: _id });

        userContract.steps[stepId].result = content;

        // remove the next steps
        userContract.steps = userContract.steps.map((step, index) => (index <= stepId ? step : []))

        await this.update({ _id: _id }, userContract);
        return content;
    }
}

module.exports = UserContractDA;