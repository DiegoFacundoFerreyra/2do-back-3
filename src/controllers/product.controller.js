import productService from "../services/product.service.js";

export const getAllProducts = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const products = await productService.getAllProducts(page, limit);
  res.status(200).json({ success: true, data: products });
};

export const getAvailableProducts = async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const products = await productService.getAvailableProducts(page, limit);
  res.status(200).json({ success: true, data: products });
};

export const getProductById = async (req, res, next) => {
  const product = await productService.getProductById(req.params.id);
  res.status(200).json({ success: true, data: product });
};

export const createProduct = async (req, res, next) => {
  const product = await productService.createProduct(req.body);
  res.status(201).json({ success: true, data: product });
};

export const updateProduct = async (req, res, next) => {
  const product = await productService.updateProduct(req.params.id, req.body);
  res.status(200).json({ success: true, data: product });
};

export const deleteProduct = async (req, res, next) => {
  await productService.deleteProduct(req.params.id);
  res.status(200).json({ success: true, message: "Product deleted" });
};
