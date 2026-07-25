import userRepository from "../repositories/user.repository.js";

class UserService {
  async getAllUsers() {
    return userRepository.findAll();
  }

  async getUserById(id) {
    const user = await userRepository.findById(id);
    if (!user) throw new Error("User not found");
    return user;
  }

  async createUser(data) {
    const existing = await userRepository.findByEmail(data.email);
    if (existing) throw new Error("Email already registered");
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
