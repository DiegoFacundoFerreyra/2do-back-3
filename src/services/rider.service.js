import riderRepository from "../repositories/rider.repository.js";
import { RiderNotFoundError } from "../errors/domainErrors.js";

class RiderService {
  async getAllRiders() {
    return riderRepository.findAll();
  }

  async getAvailableRiders() {
    return riderRepository.findAvailable();
  }

  async getRiderById(id) {
    const rider = await riderRepository.findById(id);
    if (!rider) throw new RiderNotFoundError(id);
    return rider;
  }

  async createRider(data) {
    return riderRepository.create(data);
  }

  async updateRider(id, data) {
    return riderRepository.update(id, data);
  }

  async deleteRider(id) {
    return riderRepository.delete(id);
  }
}

export default new RiderService();
