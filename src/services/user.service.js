// ROL: El "Chef de Cocina". Su trabajo es la LÓGICA DE NEGOCIO.
// REGLA: Nunca habla directo con la base de datos, solo le da órdenes al Repository.

// Importamos al "Encargado del Depósito" para que busque o guarde datos.
import userRepository from "../repositories/user.repository.js";

// Importamos los "Errores Personalizados" (nuestro libro de reglas profesional).
import {
  UserNotFoundError,
  UserAlreadyExistsError,
} from "../errors/domainErrors.js";

//  Agrupamos todas las acciones relacionadas con Usuarios.
class UserService {
  //OBTENER TODOS
  async getAllUsers() {
    // No hay reglas complejas aquí. Simplemente le pedimos al depósito la lista completa.
    return userRepository.findAll();
  }

  //OBTENER POR ID
  async getUserById(id) {
    // Paso A: Le pedimos al depósito que busque al usuario por su ID.
    const user = await userRepository.findById(id);

    // Paso B (Lógica de Negocio): Verificamos si la búsqueda tuvo éxito.
    // Si 'user' es null o undefined, significa que no existe.
    if (!user) {
      // En lugar de un error genérico, lanzamos un error profesional y específico.
      // Este error será atrapado luego por el middleware global (errorHandler.js).
      throw new UserNotFoundError(id);
    }

    // Paso C: Si existe, lo devolvemos al Controller (el Mozo).
    return user;
  }

  //CREAR USUARIO
  async createUser(data) {
    // Paso A (Lógica de Negocio): Antes de crear, validamos una regla importante.
    // Buscamos si ya existe alguien registrado con ese mismo email.
    const existing = await userRepository.findByEmail(data.email);

    // Paso B: Si encontramos un usuario existente, frenamos el proceso.
    if (existing) {
      throw new UserAlreadyExistsError(data.email);
    }

    // Paso C: Si el email está libre, le damos la orden al depósito de guardar los datos.
    return userRepository.create(data);
  }

  //ACTUALIZAR USUARIO
  async updateUser(id, data) {
    // Delegamos la actualización al depósito.
    // (Si en el futuro hubiera una regla como "no se puede cambiar el email", iría aquí).
    return userRepository.update(id, data);
  }

  //ELIMINAR USUARIO
  async deleteUser(id) {
    // Delegamos la eliminación al depósito.
    return userRepository.delete(id);
  }
}

// EXPORTACIÓN: Creamos y exportamos una ÚNICA instancia de la clase (Patrón Singleton).
// Esto significa que en toda la aplicación solo existirá UN "Chef de Usuarios",
// ahorrando memoria y manteniendo el orden.
export default new UserService();
