import Rider from "../models/rider.model.js";

class RiderRepository {
  async findAll(filters = {}) {
    return Rider.find(filters);
  }

  async findAvailable() {
    return Rider.find({ available: true });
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
