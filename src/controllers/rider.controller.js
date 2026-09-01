import riderService from "../services/rider.service.js";

export const getAllRiders = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const riders = await riderService.getAllRiders(page, limit);
  res.status(200).json({ success: true, data: riders });
};

export const getAvailableRiders = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const riders = await riderService.getAvailableRiders(page, limit);
  res.status(200).json({ success: true, data: riders });
};

export const getRiderById = async (req, res, next) => {
  const rider = await riderService.getRiderById(req.params.id);
  res.status(200).json({ success: true, data: rider });
};

export const createRider = async (req, res, next) => {
  const rider = await riderService.createRider(req.body);
  res.status(201).json({ success: true, data: rider });
};

export const updateRider = async (req, res, next) => {
  const rider = await riderService.updateRider(req.params.id, req.body);
  res.status(200).json({ success: true, data: rider });
};

export const deleteRider = async (req, res, next) => {
  await riderService.deleteRider(req.params.id);
  res.status(200).json({ success: true, message: "Rider deleted" });
};
