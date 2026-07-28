//Aquí SOLO se habla con la base de datos. No hay lógica de negocio (no se calculan precios, no se validan permisos).

// Traemos el molde de User para poder buscar y guardar.
import User from "../models/user.model.js";

class UserRepository {
  // Buscar todos. 'filters' permite pasar filtros si queremos (ej: {role: "ADMIN"})
  async findAll(filters = {}) {
    // .select("-password") es para que NUNCA devuelva la contraseña por seguridad.
    return User.find(filters).select("-password");
  }

  // Buscar por ID
  async findById(id) {
    return User.findById(id).select("-password");
  }

  // Crear uno nuevo
  async create(data) {
    const user = new User(data);
    return user.save();
  }

  // Actualizar
  async update(id, data) {
    return User.findByIdAndUpdate(id, data, { new: true }).select("-password");
  }

  // Borrar
  async delete(id) {
    return User.findByIdAndDelete(id);
  }

  // Buscar por email (útil para ver si ya está registrado)
  async findByEmail(email) {
    return User.findOne({ email });
  }
}

// Exportamos una INSTANCIA de la clase (un objeto ya creado) para usarlo directamente.
export default new UserRepository();
