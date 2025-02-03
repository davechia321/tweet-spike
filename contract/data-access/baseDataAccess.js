class BaseDataAccess {
    constructor(model) {
        this.model = model;
    }
    async create(data) {
        const { id } = data
        const isExist = await this.findOne({ id: id });
        if (isExist) {
            await this.model.updateOne({ id: id }, data);
            return isExist;
        }
        const newData = new this.model(data);
        const result = await newData.save();
        return result;
    }
    async find(filter) {
        const result = await this.model.find(filter);
        return result;
    }
    async findOne(filter) {
        const result = await this.model.findOne(filter);
        return result;
    }
    async update(filter, data) {
        const result = await this.model.updateOne(filter, data);
        return result;
    }
    async delete(filter) {
        const result = await this.model.deleteOne(filter);
        return result;
    }
}

module.exports = BaseDataAccess;