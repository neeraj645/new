import prisma from "../config/prisma.config.js";
import AppError from "../utils/appError.js";
import { MESSAGES } from "../constants/messages.js";
import { STATUS_CODES } from "../constants/statusCodes.js";

class FaqService {
  async createFaq(data) {
    const { question, answer, status } = data;

    const faq = await prisma.faq.create({
      data: {
        question: question.trim(),
        answer: answer.trim(),
        status: status !== undefined ? Boolean(status) : true,
      },
    });

    return faq;
  }

  async updateFaq(id, data) {
    const existingFaq = await prisma.faq.findUnique({
      where: { id },
    });

    if (!existingFaq) {
      throw new AppError(MESSAGES.FAQ.NOT_FOUND, STATUS_CODES.NOT_FOUND);
    }

    const updateData = {};
    if (data.question !== undefined) updateData.question = data.question.trim();
    if (data.answer !== undefined) updateData.answer = data.answer.trim();
    if (data.status !== undefined) updateData.status = Boolean(data.status);

    const updatedFaq = await prisma.faq.update({
      where: { id },
      data: updateData,
    });

    return updatedFaq;
  }

  async deleteFaq(id) {
    const existingFaq = await prisma.faq.findUnique({
      where: { id },
    });

    if (!existingFaq) {
      throw new AppError(MESSAGES.FAQ.NOT_FOUND, STATUS_CODES.NOT_FOUND);
    }

    await prisma.faq.delete({
      where: { id },
    });

    return true;
  }

  async getPublicFaqs(query = {}) {
    const { page = 1, limit = 20, search } = query;
    const skip = (Number(page) - 1) * Number(limit);

    // Public users ONLY see faqs where status is true
    const where = {
      status: true,
    };

    if (search) {
      where.OR = [
        { question: { contains: search, mode: "insensitive" } },
        { answer: { contains: search, mode: "insensitive" } },
      ];
    }

    const [faqs, total] = await Promise.all([
      prisma.faq.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: "desc" },
      }),
      prisma.faq.count({ where }),
    ]);

    return {
      faqs,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    };
  }

  async getAdminFaqs(query = {}) {
    const { page = 1, limit = 20, search, status } = query;
    const skip = (Number(page) - 1) * Number(limit);

    const where = {};

    if (status !== undefined && status !== "") {
      where.status = status === "true" || status === true;
    }

    if (search) {
      where.OR = [
        { question: { contains: search, mode: "insensitive" } },
        { answer: { contains: search, mode: "insensitive" } },
      ];
    }

    const [faqs, total] = await Promise.all([
      prisma.faq.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: "desc" },
      }),
      prisma.faq.count({ where }),
    ]);

    return {
      faqs,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    };
  }

  async getFaqById(id, isAdmin = false) {
    const faq = await prisma.faq.findUnique({
      where: { id },
    });

    if (!faq) {
      throw new AppError(MESSAGES.FAQ.NOT_FOUND, STATUS_CODES.NOT_FOUND);
    }

    // Non-admin users cannot access inactive FAQs
    if (!isAdmin && !faq.status) {
      throw new AppError(MESSAGES.FAQ.NOT_FOUND, STATUS_CODES.NOT_FOUND);
    }

    return faq;
  }
}

export default new FaqService();
