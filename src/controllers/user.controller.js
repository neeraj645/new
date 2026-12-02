import asyncWrapper from "../middlewares/asyncWrapper.js";
import userService from "../services/user.service.js";
import { MESSAGES } from "../constants/messages.js";
import { STATUS_CODES } from "../constants/statusCodes.js";
import { successResponse } from "../utils/response.js";

export const getUserProfile = asyncWrapper(async (req, res) => {
  const profile = await userService.getProfile(req.user.userId);

  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.USER.PROFILE_FETCH_SUCCESS,
    profile
  );
});

export const updateUserProfile = asyncWrapper(async (req, res) => {
  const profile = await userService.updateProfile(
    req.user.userId,
    req.validatedData.body
  );

  return successResponse(
    res,
    STATUS_CODES.OK,
    MESSAGES.USER.UPDATED,
    profile
  );
});
