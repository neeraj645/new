import prisma from "../config/prisma.config.js";
import AppError from "../utils/appError.js";
import { MESSAGES } from "../constants/messages.js";
import { STATUS_CODES } from "../constants/statusCodes.js";
import { comparePassword, hashPassword } from "../helper/hash.helper.js";

class UserService {
  async getProfile(userId) {
    const user = await prisma.user.findFirst({
      where: {
        id: userId,
        isDeleted: false,
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        avatar: true,
      },
    });

    if (!user) {
      throw new AppError(MESSAGES.USER.NOT_FOUND, STATUS_CODES.NOT_FOUND);
    }

    return user;
  }

  async updateProfile(userId, data) {
    const user = await prisma.user.findFirst({
      where: {
        id: userId,
        isDeleted: false,
        status: "ACTIVE",
        isVerified: true,
      },
      select: {
        email: true,
        password: true,
      },
    });

    if (!user) {
      throw new AppError(MESSAGES.USER.NOT_FOUND, STATUS_CODES.NOT_FOUND);
    }

    if (data.password !== undefined) {
      const currentPasswordIsValid = await comparePassword(
        data.currentPassword,
        user.password
      );

      if (!currentPasswordIsValid) {
        throw new AppError(
          MESSAGES.AUTH.CURRENT_PASSWORD_INVALID,
          STATUS_CODES.UNAUTHORIZED
        );
      }
    }

    const updateData = {};

    if (data.name !== undefined) updateData.name = data.name;
    if (data.phone !== undefined) updateData.phone = data.phone;

    if (data.email !== undefined) {
      if (data.email !== user.email) {
        const existingUser = await prisma.user.findUnique({
          where: { email: data.email },
          select: { id: true },
        });

        if (existingUser && existingUser.id !== userId) {
          throw new AppError(
            MESSAGES.AUTH.EMAIL_ALREADY_REGISTERED,
            STATUS_CODES.BAD_REQUEST
          );
        }

        updateData.isVerified = false;
      }

      updateData.email = data.email;
    }

    if (data.password !== undefined) {
      updateData.password = await hashPassword(data.password);
    }

    try {
      return await prisma.user.update({
        where: { id: userId },
        data: updateData,
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          avatar: true,
          isVerified: true,
        },
      });
    } catch (error) {
      if (error.code === "P2002") {
        throw new AppError(
          MESSAGES.AUTH.EMAIL_ALREADY_REGISTERED,
          STATUS_CODES.BAD_REQUEST
        );
      }

      throw error;
    }
  }
}

export default new UserService();
