// Repositorio para gestionar metadatos de documentos en la base de datos.
// ROL: Gestiona los metadatos de documentos en la base de datos.

import User from "../models/user.model.js";
import Delivery from "../models/delivery.model.js";

class DocumentRepository {
  // Agregar documento a un usuario
  async addUserDocument(userId, documentData) {
    return User.findByIdAndUpdate(
      userId,
      { $push: { documents: documentData } },
      { new: true },
    ).select("-password");
  }

  // Agregar comprobante a una entrega
  async addDeliveryReceipt(deliveryId, receiptData) {
    return Delivery.findByIdAndUpdate(
      deliveryId,
      { receipt: receiptData },
      { new: true },
    )
      .populate("order")
      .populate("rider");
  }

  // Obtener todos los documentos de un usuario
  async getUserDocuments(userId) {
    return User.findById(userId).select("documents").select("-password");
  }
}

export default new DocumentRepository();
