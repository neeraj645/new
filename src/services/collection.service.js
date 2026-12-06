import prisma from "../config/prisma.config.js";
import AppError from "../utils/appError.js";
import { MESSAGES } from "../constants/messages.js";
import { STATUS_CODES } from "../constants/statusCodes.js";

class CollectionService {
  async createCollection(data) {
    const { name, description, image, status } = data;

    return prisma.collection.create({
      data: {
        name: name.trim(),
        description: description ? description.trim() : null,
        image: image ? image.trim() : "",
        status: status !== undefined ? Boolean(status) : true,
      },
    });
  }

  async updateCollection(id, data) {
    const existingCollection = await prisma.collection.findUnique({
      where: { id },
    });

    if (!existingCollection) {
      throw new AppError(
        MESSAGES.COLLECTION.NOT_FOUND,
        STATUS_CODES.NOT_FOUND
      );
    }

    const updateData = {};
    if (data.name !== undefined) updateData.name = data.name.trim();
    if (data.description !== undefined) {
      updateData.description = data.description
        ? data.description.trim()
        : null;
    }
    if (data.image !== undefined) {
      updateData.image = data.image ? data.image.trim() : "";
    }
    if (data.status !== undefined) {
      updateData.status = Boolean(data.status);
    }

    return prisma.collection.update({
      where: { id },
      data: updateData,
    });
  }

  async deleteCollection(id) {
    const existingCollection = await prisma.collection.findUnique({
      where: { id },
    });

    if (!existingCollection) {
      throw new AppError(
        MESSAGES.COLLECTION.NOT_FOUND,
        STATUS_CODES.NOT_FOUND
      );
    }

    await prisma.collection.delete({ where: { id } });
  }

  async getPublicCollections(query = {}) {
    const { page = 1, limit = 20, search } = query;
    const skip = (Number(page) - 1) * Number(limit);
    const where = { status: true };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    const [collections, total] = await Promise.all([
      prisma.collection.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: "desc" },
      }),
      prisma.collection.count({ where }),
    ]);

    return {
      collections,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    };
  }

  async getAdminCollections(query = {}) {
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

    const [collections, total] = await Promise.all([
      prisma.collection.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: "desc" },
      }),
      prisma.collection.count({ where }),
    ]);

    return {
      collections,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    };
  }

  async getCollectionById(id, isAdmin = false) {
    const collection = await prisma.collection.findUnique({
      where: { id },
    });

    if (!collection) {
      throw new AppError(
        MESSAGES.COLLECTION.NOT_FOUND,
        STATUS_CODES.NOT_FOUND
      );
    }

    if (!isAdmin && !collection.status) {
      throw new AppError(
        MESSAGES.COLLECTION.NOT_FOUND,
        STATUS_CODES.NOT_FOUND
      );
    }

    return collection;
  }
}

export default new CollectionService();
