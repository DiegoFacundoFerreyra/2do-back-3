import Rider from "../models/rider.model.js";

class RiderRepository {
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return Rider.find().skip(skip).limit(limit).sort({ createdAt: -1 });
  }

  async findAvailable(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return Rider.find({ available: true })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
  }

  async findById(id) {
    return Rider.findById(id);
  }

  async create(data) {
    const rider = new Rider(data);
    return rider.save();
  }

  async update(id, data) {
    return Rider.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id) {
    return Rider.findByIdAndDelete(id);
  }
}

export default new RiderRepository();
