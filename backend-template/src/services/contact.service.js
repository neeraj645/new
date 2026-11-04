import prisma from "../config/prisma.config.js";

class ContactService {
  async submitContact(data) {
    let { name, email, message, type } = data;

    // Determine type if not explicitly provided
    if (!type) {
      type = message && message.trim().length > 0 ? "FULL" : "SIMPLE";
    } else {
      type = type.toUpperCase();
    }

    const contact = await prisma.contact.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        message: message && message.trim().length > 0 ? message.trim() : null,
        type,
      },
    });

    return contact;
  }

  async getAllContacts(query = {}) {
    const { page = 1, limit = 10, type } = query;
    const skip = (Number(page) - 1) * Number(limit);

    const where = {};
    if (type) {
      where.type = type.toUpperCase();
    }

    const [contacts, total] = await Promise.all([
      prisma.contact.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: "desc" },
      }),
      prisma.contact.count({ where }),
    ]);

    return {
      contacts,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      },
    };
  }
}

export default new ContactService();
