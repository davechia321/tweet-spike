const BaseDataAccess = require("./baseDataAccess");
const UserContractDA = require("./userContractDA");
const { Workflows, UserContracts } = require("../models");

const workflowsDA = new BaseDataAccess(Workflows);
const userContractsDA = new UserContractDA(UserContracts);

module.exports = {
    workflowsDA,
    userContractsDA
}