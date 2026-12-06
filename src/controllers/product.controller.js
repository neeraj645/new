import productService from "../services/product.service.js";
import asyncWrapper from "../middlewares/asyncWrapper.js";
import logger from "../config/logger.js";
import { successResponse } from "../utils/response.js";
import { MESSAGES } from "../constants/messages.js";
import { STATUS_CODES } from "../constants/statusCodes.js";

export const createProduct = asyncWrapper(async (req, res) => {
  const result = await productService.createProduct(req.validatedData.body);
  logger.info(`Product created by Admin: ${result.id}`);
  return successResponse(
    res,
    STATUS_CODES.CREATED,
    MESSAGES.PRODUCT.CREATED,
    result
  );
});

export const updateProduct = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  const result = await productService.updateProduct(
    id,
    req.validatedData.body
  );
  logger.info(`Product updated by Admin: ${id}`);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.PRODUCT.UPDATED,
    result
  );
});

export const deleteProduct = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  await productService.deleteProduct(id);
  logger.info(`Product deleted by Admin: ${id}`);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.PRODUCT.DELETED
  );
});

export const getAdminProducts = asyncWrapper(async (req, res) => {
  const { products, pagination } =
    await productService.getAdminProducts(req.query);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.PRODUCT.FETCH_SUCCESS,
    products,
    pagination
  );
});

export const getPublicProducts = asyncWrapper(async (req, res) => {
  const { products, pagination } =
    await productService.getPublicProducts(req.query);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.PRODUCT.FETCH_SUCCESS,
    products,
    pagination
  );
});

export const getProductById = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  const isAdmin = req.user?.role === "ADMIN";
  const product = await productService.getProductById(id, isAdmin);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.PRODUCT.FETCH_SUCCESS,
    product
  );
});
