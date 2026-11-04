import prisma from "../config/prisma.config.js";
import AppError from "../utils/appError.js";
import { MESSAGES } from "../constants/messages.js";
import { STATUS_CODES } from "../constants/statusCodes.js";

class FabricService {
  async createFabric(data) {
    const { name, description, image, status } = data;

    const fabric = await prisma.fabric.create({
      data: {
        name: name.trim(),
        description: description ? description.trim() : null,
        image: image ? image.trim() : "",
        status: status !== undefined ? Boolean(status) : true,
      },
    });

    return fabric;
  }

  async updateFabric(id, data) {
    const existingFabric = await prisma.fabric.findUnique({
      where: { id },
    });

    if (!existingFabric) {
      throw new AppError(MESSAGES.FABRIC.NOT_FOUND, STATUS_CODES.NOT_FOUND);
    }

    const updateData = {};
    if (data.name !== undefined) updateData.name = data.name.trim();
    if (data.description !== undefined) updateData.description = data.description ? data.description.trim() : null;
    if (data.image !== undefined) updateData.image = data.image ? data.image.trim() : "";
    if (data.status !== undefined) updateData.status = Boolean(data.status);

    const updatedFabric = await prisma.fabric.update({
      where: { id },
      data: updateData,
    });

    return updatedFabric;
  }

  async deleteFabric(id) {
    const existingFabric = await prisma.fabric.findUnique({
      where: { id },
    });

    if (!existingFabric) {
      throw new AppError(MESSAGES.FABRIC.NOT_FOUND, STATUS_CODES.NOT_FOUND);
    }

    await prisma.fabric.delete({
      where: { id },
    });

    return true;
  }

  async getPublicFabrics(query = {}) {
    const { page = 1, limit = 20, search } = query;
    const skip = (Number(page) - 1) * Number(limit);

    // Public users ONLY see fabrics where status is true
    const where = {
      status: true,
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const [fabrics, total] = await Promise.all([
      prisma.fabric.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: "desc" },
      }),
      prisma.fabric.count({ where }),
    ]);

    return {
      fabrics,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    };
  }

  async getAdminFabrics(query = {}) {
    const { page = 1, limit = 20, search, status } = query;
    const skip = (Number(page) - 1) * Number(limit);

    const where = {};

    if (status !== undefined && status !== "") {
      where.status = status === "true" || status === true;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const [fabrics, total] = await Promise.all([
      prisma.fabric.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: "desc" },
      }),
      prisma.fabric.count({ where }),
    ]);

    return {
      fabrics,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    };
  }

  async getFabricById(id, isAdmin = false) {
    const fabric = await prisma.fabric.findUnique({
      where: { id },
    });

    if (!fabric) {
      throw new AppError(MESSAGES.FABRIC.NOT_FOUND, STATUS_CODES.NOT_FOUND);
    }

    // Non-admin users cannot access inactive fabrics
    if (!isAdmin && !fabric.status) {
      throw new AppError(MESSAGES.FABRIC.NOT_FOUND, STATUS_CODES.NOT_FOUND);
    }

    return fabric;
  }
}

export default new FabricService();
