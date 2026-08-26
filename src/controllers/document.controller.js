// ROL: Controller para endpoints de carga de documentos y comprobantes.

import documentService from "../services/document.service.js";

// Subir documento de usuario
export const uploadUserDocument = async (req, res, next) => {
  const { id } = req.params;
  const { documentType } = req.body;
  const file = req.file;

  const user = await documentService.uploadUserDocument(id, file, documentType);

  res.status(200).json({
    success: true,
    message: "Documento subido exitosamente",
    data: user,
  });
};

// Subir comprobante de entrega
export const uploadDeliveryReceipt = async (req, res, next) => {
  const { id } = req.params;
  const file = req.file;

  const delivery = await documentService.uploadDeliveryReceipt(id, file);

  res.status(200).json({
    success: true,
    message: "Comprobante subido exitosamente",
    data: delivery,
  });
};

// Obtener documentos de un usuario
export const getUserDocuments = async (req, res, next) => {
  const { id } = req.params;

  const documents = await documentService.getUserDocuments(id);

  res.status(200).json({
    success: true,
    data: documents,
  });
};
