import userRepository from "../repositories/user.repository.js";
import {
  UserNotFoundError,
  UserAlreadyExistsError,
} from "../errors/domainErrors.js";

class UserService {
  async getAllUsers(page = 1, limit = 10) {
    return userRepository.findAll(page, limit);
  }

  async getUserById(id) {
    const user = await userRepository.findById(id);
    if (!user) throw new UserNotFoundError(id);
    return user;
  }

  async createUser(data) {
    const existing = await userRepository.findByEmail(data.email);
    if (existing) throw new UserAlreadyExistsError(data.email);
    return userRepository.create(data);
  }

  async updateUser(id, data) {
    return userRepository.update(id, data);
  }

  async deleteUser(id) {
    return userRepository.delete(id);
  }
}

export default new UserService();
