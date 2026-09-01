//Aquí SOLO se habla con la base de datos. No hay lógica de negocio (no se calculan precios, no se validan permisos).
// Traemos el molde de User para poder buscar y guardar.

import User from "../models/user.model.js";

class UserRepository {
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return User.find()
      .skip(skip)
      .limit(limit)
      .select("-password")
      .sort({ createdAt: -1 });
  }

  async findById(id) {
    return User.findById(id).select("-password");
  }

  async findByEmail(email) {
    return User.findOne({ email });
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
}

export default new UserRepository();
