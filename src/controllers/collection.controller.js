import collectionService from "../services/collection.service.js";
import asyncWrapper from "../middlewares/asyncWrapper.js";
import logger from "../config/logger.js";
import { successResponse } from "../utils/response.js";
import { MESSAGES } from "../constants/messages.js";
import { STATUS_CODES } from "../constants/statusCodes.js";

export const createCollection = asyncWrapper(async (req, res) => {
  const result =
    await collectionService.createCollection(req.validatedData.body);
  logger.info(`Collection created by Admin: ${result.id}`);
  return successResponse(
    res,
    STATUS_CODES.CREATED,
    MESSAGES.COLLECTION.CREATED,
    result
  );
});

export const updateCollection = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  const result = await collectionService.updateCollection(
    id,
    req.validatedData.body
  );
  logger.info(`Collection updated by Admin: ${id}`);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.COLLECTION.UPDATED,
    result
  );
});

export const deleteCollection = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  await collectionService.deleteCollection(id);
  logger.info(`Collection deleted by Admin: ${id}`);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.COLLECTION.DELETED
  );
});

export const getAdminCollections = asyncWrapper(async (req, res) => {
  const { collections, pagination } =
    await collectionService.getAdminCollections(req.query);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.COLLECTION.FETCH_SUCCESS,
    collections,
    pagination
  );
});

export const getPublicCollections = asyncWrapper(async (req, res) => {
  const { collections, pagination } =
    await collectionService.getPublicCollections(req.query);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.COLLECTION.FETCH_SUCCESS,
    collections,
    pagination
  );
});

export const getCollectionById = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  const isAdmin = req.user?.role === "ADMIN";
  const collection =
    await collectionService.getCollectionById(id, isAdmin);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.COLLECTION.FETCH_SUCCESS,
    collection
  );
});
