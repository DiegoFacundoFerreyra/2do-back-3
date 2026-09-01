import userService from "../services/user.service.js";

export const getAllUsers = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const users = await userService.getAllUsers(page, limit);
  res.status(200).json({ success: true, data: users });
};

export const getUserById = async (req, res, next) => {
  const user = await userService.getUserById(req.params.id);
  res.status(200).json({ success: true, data: user });
};

export const createUser = async (req, res, next) => {
  const user = await userService.createUser(req.body);
  res.status(201).json({ success: true, data: user });
};

export const updateUser = async (req, res, next) => {
  const user = await userService.updateUser(req.params.id, req.body);
  res.status(200).json({ success: true, data: user });
};

export const deleteUser = async (req, res, next) => {
  await userService.deleteUser(req.params.id);
  res.status(200).json({ success: true, message: "User deleted" });
};
