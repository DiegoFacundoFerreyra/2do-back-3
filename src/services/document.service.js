// ROL: Lógica de negocio para carga y gestión de documentos.

import documentRepository from "../repositories/document.repository.js";
import userRepository from "../repositories/user.repository.js";
import deliveryRepository from "../repositories/delivery.repository.js";
import { DOCUMENT_TYPES } from "../constants/index.js";
import {
  UserNotFoundError,
  DeliveryNotFoundError,
  InvalidDocumentTypeError,
  FileRequiredError,
} from "../errors/domainErrors.js";
import logger from "../config/logger.js";

class DocumentService {
  // Subir documento de usuario
  async uploadUserDocument(userId, file, documentType) {
    // 1. Validar que el usuario existe
    const user = await userRepository.findById(userId);
    if (!user) {
      logger.warning(
        `Intento de subir documento para usuario inexistente: ${userId}`,
      );
      throw new UserNotFoundError(userId);
    }

    // 2. Validar que se envió un archivo
    if (!file) {
      throw new FileRequiredError();
    }

    // 3. Validar tipo de documento
    if (!Object.values(DOCUMENT_TYPES).includes(documentType)) {
      logger.warning(`Tipo de documento inválido: ${documentType}`);
      throw new InvalidDocumentTypeError(documentType);
    }

    // 4. Crear metadatos del documento
    const documentData = {
      originalName: file.originalname,
      storedName: file.filename,
      path: file.path,
      mimetype: file.mimetype,
      size: file.size,
      documentType: documentType,
    };

    // 5. Guardar metadatos en la base de datos
    const updatedUser = await documentRepository.addUserDocument(
      userId,
      documentData,
    );

    logger.info(
      `Documento ${documentType} subido para usuario ${userId}: ${file.originalname}`,
    );

    return updatedUser;
  }

  // Subir comprobante de entrega
  async uploadDeliveryReceipt(deliveryId, file) {
    // 1. Validar que la entrega existe
    const delivery = await deliveryRepository.findById(deliveryId);
    if (!delivery) {
      logger.warning(
        `Intento de subir comprobante para entrega inexistente: ${deliveryId}`,
      );
      throw new DeliveryNotFoundError(deliveryId);
    }

    // 2. Validar que se envió un archivo
    if (!file) {
      throw new FileRequiredError();
    }

    // 3. Crear metadatos del comprobante
    const receiptData = {
      originalName: file.originalname,
      storedName: file.filename,
      path: file.path,
      mimetype: file.mimetype,
      size: file.size,
    };

    // 4. Guardar metadatos en la base de datos
    const updatedDelivery = await documentRepository.addDeliveryReceipt(
      deliveryId,
      receiptData,
    );

    logger.info(
      `Comprobante subido para entrega ${deliveryId}: ${file.originalname}`,
    );

    return updatedDelivery;
  }

  // Obtener documentos de un usuario
  async getUserDocuments(userId) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new UserNotFoundError(userId);
    }
    return user.documents;
  }
}

export default new DocumentService();
