import faqService from "../services/faq.service.js";
import asyncWrapper from "../middlewares/asyncWrapper.js";
import logger from "../config/logger.js";
import { successResponse } from "../utils/response.js";
import { MESSAGES } from "../constants/messages.js";
import { STATUS_CODES } from "../constants/statusCodes.js";

// =============================== Admin Controllers ===============================
export const createFaq = asyncWrapper(async (req, res) => {
  const result = await faqService.createFaq(req.validatedData.body);
  logger.info(`FAQ created by Admin: ${result.id}`);
  return successResponse(
    res,
    STATUS_CODES.CREATED,
    MESSAGES.FAQ.CREATED,
    result
  );
});

export const updateFaq = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  const result = await faqService.updateFaq(id, req.validatedData.body);
  logger.info(`FAQ updated by Admin: ${id}`);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.FAQ.UPDATED,
    result
  );
});

export const deleteFaq = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  await faqService.deleteFaq(id);
  logger.info(`FAQ deleted by Admin: ${id}`);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.FAQ.DELETED
  );
});

export const getAdminFaqs = asyncWrapper(async (req, res) => {
  const { faqs, pagination } = await faqService.getAdminFaqs(req.query);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.FAQ.FETCH_SUCCESS,
    faqs,
    pagination
  );
});

// =============================== Public / User Controllers ===============================
export const getPublicFaqs = asyncWrapper(async (req, res) => {
  const { faqs, pagination } = await faqService.getPublicFaqs(req.query);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.FAQ.FETCH_SUCCESS,
    faqs,
    pagination
  );
});

export const getFaqById = asyncWrapper(async (req, res) => {
  const { id } = req.params;
  const isAdmin = req.user?.role === "ADMIN";
  const faq = await faqService.getFaqById(id, isAdmin);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.FAQ.FETCH_SUCCESS,
    faq
  );
});
