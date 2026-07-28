// ARCHIVO: src/controllers/rider.controller.js
// ROL: El "Mozo de la sección Repartidores". Atiende todo lo de Riders.
// REGLA: Solo habla con riderService. Sin try/catch, sin tocar la base de datos.
// IMPORT: Traemos al "Chef de Repartidores".
import riderService from "../services/rider.service.js";

//BTENER TODOS LOS REPARTIDORES
export const getAllRiders = async (req, res, next) => {
  const riders = await riderService.getAllRiders();
  res.status(200).json({ success: true, data: riders });
};

//OBTENER REPARTIDORES DISPONIBLES
// Cuando el cliente hace GET /api/riders/available
export const getAvailableRiders = async (req, res, next) => {
  // Solo los repartidores que tienen available: true.
  const riders = await riderService.getAvailableRiders();
  res.status(200).json({ success: true, data: riders });
};

// OBTENER UN REPARTIDOR POR ID
export const getRiderById = async (req, res, next) => {
  const rider = await riderService.getRiderById(req.params.id);
  res.status(200).json({ success: true, data: rider });
};

//CREAR UN NUEVO REPARTIDOR
export const createRider = async (req, res, next) => {
  const rider = await riderService.createRider(req.body);
  res.status(201).json({ success: true, data: rider });
};

//ACTUALIZAR UN REPARTIDOR
export const updateRider = async (req, res, next) => {
  const rider = await riderService.updateRider(req.params.id, req.body);
  res.status(200).json({ success: true, data: rider });
};

//ELIMINAR UN REPARTIDOR
export const deleteRider = async (req, res, next) => {
  await riderService.deleteRider(req.params.id);
  res.status(200).json({ success: true, message: "Rider deleted" });
};
