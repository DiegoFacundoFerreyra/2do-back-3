import riderService from "../services/rider.service.js";

export const getAllRiders = async (req, res) => {
  try {
    const riders = await riderService.getAllRiders();
    res.status(200).json(riders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAvailableRiders = async (req, res) => {
  try {
    const riders = await riderService.getAvailableRiders();
    res.status(200).json(riders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getRiderById = async (req, res) => {
  try {
    const rider = await riderService.getRiderById(req.params.id);
    res.status(200).json(rider);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

export const createRider = async (req, res) => {
  try {
    const rider = await riderService.createRider(req.body);
    res.status(201).json(rider);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const updateRider = async (req, res) => {
  try {
    const rider = await riderService.updateRider(req.params.id, req.body);
    res.status(200).json(rider);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteRider = async (req, res) => {
  try {
    await riderService.deleteRider(req.params.id);
    res.status(200).json({ message: "Rider deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
