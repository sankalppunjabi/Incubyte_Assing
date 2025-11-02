import { Request, Response } from 'express';
import prisma from '../utils/prisma';

export const getAllSweets = async (req: Request, res: Response) => {
  try {
    const sweets = await prisma.sweet.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.json(sweets);
  } catch (error) {
    console.error('Get all sweets error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const searchSweets = async (req: Request, res: Response) => {
  try {
    const { q, color, category, minPrice, maxPrice } = req.query;

    const where: any = {};

    if (q && typeof q === 'string') {
      const searchTerm = q.toLowerCase();
      where.OR = [
        { name: { contains: searchTerm } },
        { description: { contains: searchTerm } },
        { category: { contains: searchTerm } }
      ];
    }

    if (color && typeof color === 'string') {
      where.color = color.toLowerCase();
    }

    if (category && typeof category === 'string') {
      where.category = { contains: category, mode: 'insensitive' };
    }

    // Price range filtering
    if (minPrice) {
      where.price = { ...where.price, gte: parseFloat(minPrice as string) };
    }
    if (maxPrice) {
      where.price = { ...where.price, lte: parseFloat(maxPrice as string) };
    }

    const sweets = await prisma.sweet.findMany({
      where,
      orderBy: {
        createdAt: 'desc'
      }
    });

    // For SQLite, we filter case-insensitive manually if needed
    let filteredSweets = sweets;
    if (q && typeof q === 'string') {
      const searchTerm = q.toLowerCase();
      filteredSweets = sweets.filter(
        sweet =>
          sweet.name.toLowerCase().includes(searchTerm) ||
          (sweet.description && sweet.description.toLowerCase().includes(searchTerm)) ||
          sweet.category.toLowerCase().includes(searchTerm)
      );
    }

    if (category && typeof category === 'string') {
      const categoryTerm = category.toLowerCase();
      filteredSweets = filteredSweets.filter(
        sweet => sweet.category.toLowerCase().includes(categoryTerm)
      );
    }

    res.json(filteredSweets);
  } catch (error) {
    console.error('Search sweets error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

