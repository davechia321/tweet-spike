const userContractService = require("../services/userContract");

const contractController = {
    sendInitMessage: async (req, res) => {
        try {
            const { userAddress, initMessage } = req.body;
            console.log({ userAddress, initMessage })
            const userContract = await userContractService.create({ userAddress, initMessage });
            console.log({ userContract })
            res.json(userContract);
        } catch (error) {
            console.log("sendInitMessage-error: ", error.message);
        }
    },
    sendMessage: async (req, res) => {
        try {
            const { _id, stepId, content } = req.body;
            const response = await userContractService.addMessage({ _id, stepId, content });
            res.json(response);
        } catch (error) {
            console.log("send-message-error: ", error.message);
        }
    },
    getContracts: async (req, res) => {
        try {
            const { userAddress } = req.params;
            console.log({ userAddress })
            const contracts = await userContractService.getContractsByUser(userAddress);
            res.json(contracts);
        } catch (error) {
            console.log("get-contract-error: ", error.message);
        }
    },
    saveResult: async (req, res) => {
        try {
            const { _id, stepId } = req.body;
            console.log(req.body, "save-result")
            const result = await userContractService.saveResult({ _id, stepId });
            res.json(result);

        } catch (error) {
            console.log("save-result-error: ", error.message);
        }
    },
    deleteContract: async (req, res) => {
        try {
            const { _id } = req.body;
            await userContractService.deleteContractById({ _id });

        } catch (error) {
            console.log("delete-contract-error", error.message);
        }
    }
}

module.exports = contractController;