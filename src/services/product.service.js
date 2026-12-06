import prisma from "../config/prisma.config.js";
import AppError from "../utils/appError.js";
import { MESSAGES } from "../constants/messages.js";
import { STATUS_CODES } from "../constants/statusCodes.js";

class ProductService {
  async validateReferences(collectionId, fabricId) {
    const [collection, fabric] = await Promise.all([
      prisma.collection.findFirst({
        where: { id: collectionId, status: true },
        select: { id: true },
      }),
      prisma.fabric.findFirst({
        where: { id: fabricId, status: true },
        select: { id: true },
      }),
    ]);

    if (!collection) {
      throw new AppError(
        "Collection not found",
        STATUS_CODES.NOT_FOUND
      );
    }

    if (!fabric) {
      throw new AppError("Fabric not found", STATUS_CODES.NOT_FOUND);
    }
  }

  async createProduct(data) {
    await this.validateReferences(data.collectionId, data.fabricId);

    return prisma.product.create({
      data: {
        name: data.name.trim(),
        description: data.description ? data.description.trim() : null,
        thumbnail: data.thumbnail ? data.thumbnail.trim() : "",
        images: data.images,
        review: data.review,
        price: data.price,
        sizes: data.sizes,
        details: data.details,
        collectionId: data.collectionId,
        fabricId: data.fabricId,
        status: data.status,
      },
      include: {
        collection: true,
        fabric: true,
      },
    });
  }

  async updateProduct(id, data) {
    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      throw new AppError(
        MESSAGES.PRODUCT.NOT_FOUND,
        STATUS_CODES.NOT_FOUND
      );
    }

    const collectionId = data.collectionId ?? existingProduct.collectionId;
    const fabricId = data.fabricId ?? existingProduct.fabricId;
    await this.validateReferences(collectionId, fabricId);

    const updateData = {};
    if (data.name !== undefined) updateData.name = data.name.trim();
    if (data.description !== undefined) {
      updateData.description = data.description
        ? data.description.trim()
        : null;
    }
    if (data.thumbnail !== undefined) {
      updateData.thumbnail = data.thumbnail.trim();
    }
    if (data.images !== undefined) updateData.images = data.images;
    if (data.review !== undefined) updateData.review = data.review;
    if (data.price !== undefined) updateData.price = data.price;
    if (data.sizes !== undefined) updateData.sizes = data.sizes;
    if (data.details !== undefined) updateData.details = data.details;
    if (data.collectionId !== undefined) {
      updateData.collectionId = data.collectionId;
    }
    if (data.fabricId !== undefined) updateData.fabricId = data.fabricId;
    if (data.status !== undefined) updateData.status = Boolean(data.status);

    return prisma.product.update({
      where: { id },
      data: updateData,
      include: {
        collection: true,
        fabric: true,
      },
    });
  }

  async deleteProduct(id) {
    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      throw new AppError(
        MESSAGES.PRODUCT.NOT_FOUND,
        STATUS_CODES.NOT_FOUND
      );
    }

    await prisma.product.delete({ where: { id } });
  }

  async getPublicProducts(query = {}) {
    const { page = 1, limit = 20, search, collectionId, fabricId } = query;
    const skip = (Number(page) - 1) * Number(limit);
    const where = { status: true };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }
    if (collectionId) where.collectionId = collectionId;
    if (fabricId) where.fabricId = fabricId;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: "desc" },
        include: {
          collection: true,
          fabric: true,
        },
      }),
      prisma.product.count({ where }),
    ]);

    return {
      products,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    };
  }

  async getAdminProducts(query = {}) {
    const {
      page = 1,
      limit = 20,
      search,
      status,
      collectionId,
      fabricId,
    } = query;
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
    if (collectionId) where.collectionId = collectionId;
    if (fabricId) where.fabricId = fabricId;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: "desc" },
        include: {
          collection: true,
          fabric: true,
        },
      }),
      prisma.product.count({ where }),
    ]);

    return {
      products,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    };
  }

  async getProductById(id, isAdmin = false) {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        collection: true,
        fabric: true,
      },
    });

    if (!product) {
      throw new AppError(
        MESSAGES.PRODUCT.NOT_FOUND,
        STATUS_CODES.NOT_FOUND
      );
    }

    if (!isAdmin && !product.status) {
      throw new AppError(
        MESSAGES.PRODUCT.NOT_FOUND,
        STATUS_CODES.NOT_FOUND
      );
    }

    return product;
  }
}

export default new ProductService();
