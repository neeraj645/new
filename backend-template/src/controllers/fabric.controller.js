import fabricService from "../services/fabric.service.js";
import asyncWrapper from "../middlewares/asyncWrapper.js";
import logger from "../config/logger.js";
import { successResponse } from "../utils/response.js";
import { MESSAGES } from "../constants/messages.js";
import { STATUS_CODES } from "../constants/statusCodes.js";

// =============================== Admin Controllers ===============================
export const createFabric = asyncWrapper(async (req, res) => {
  const result = await fabricService.createFabric(req.validatedData.body);
  logger.info(`Fabric created by Admin: ${result.id}`);
  return successResponse(
    res,
    STATUS_CODES.CREATED,
    MESSAGES.FABRIC.CREATED,
    result
  );
});

export const updateFabric = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  const result = await fabricService.updateFabric(id, req.validatedData.body);
  logger.info(`Fabric updated by Admin: ${id}`);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.FABRIC.UPDATED,
    result
  );
});

export const deleteFabric = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  await fabricService.deleteFabric(id);
  logger.info(`Fabric deleted by Admin: ${id}`);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.FABRIC.DELETED
  );
});

export const getAdminFabrics = asyncWrapper(async (req, res) => {
  const { fabrics, pagination } = await fabricService.getAdminFabrics(req.query);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.FABRIC.FETCH_SUCCESS,
    fabrics,
    pagination
  );
});

// =============================== Public / User Controllers ===============================
export const getPublicFabrics = asyncWrapper(async (req, res) => {
  const { fabrics, pagination } = await fabricService.getPublicFabrics(req.query);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.FABRIC.FETCH_SUCCESS,
    fabrics,
    pagination
  );
});

export const getFabricById = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  const isAdmin = req.user?.role === "ADMIN";
  const fabric = await fabricService.getFabricById(id, isAdmin);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.FABRIC.FETCH_SUCCESS,
    fabric
  );
});
