import User from "../models/user.model.js";

class UserRepository {
  async findAll(filters = {}) {
    return User.find(filters).select("-password");
  }

  async findById(id) {
    return User.findById(id).select("-password");
  }

  async create(data) {
    const user = new User(data);
    return user.save();
  }

  async update(id, data) {
    return User.findByIdAndUpdate(id, data, { new: true }).select("-password");
  }

  async delete(id) {
    return User.findByIdAndDelete(id);
  }

  async findByEmail(email) {
    return User.findOne({ email });
  }
}

export default new UserRepository();
