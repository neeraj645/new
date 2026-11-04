import contactService from "../services/contact.service.js";
import asyncWrapper from "../middlewares/asyncWrapper.js";
import logger from "../config/logger.js";
import { successResponse } from "../utils/response.js";
import { MESSAGES } from "../constants/messages.js";
import { STATUS_CODES } from "../constants/statusCodes.js";

export const submitContact = asyncWrapper(async (req, res) => {
  const result = await contactService.submitContact(req.validatedData.body);
  logger.info(`Contact submission received from ${result.email} (Type: ${result.type})`);
  return successResponse(
    res,
    STATUS_CODES.CREATED,
    MESSAGES.CONTACT.SUBMIT_SUCCESS,
    result
  );
});

export const getAllContacts = asyncWrapper(async (req, res) => {
  const { contacts, pagination } = await contactService.getAllContacts(req.query);
  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.CONTACT.FETCH_SUCCESS,
    contacts,
    pagination
  );
});
