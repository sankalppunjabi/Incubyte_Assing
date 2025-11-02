import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { validationResult } from 'express-validator';
import { AuthRequest } from '../middleware/auth.middleware';

export const createSweet = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array() });
    }

    const { name, description, category, price, stock, color } = req.body;

    const sweet = await prisma.sweet.create({
      data: {
        name,
        description,
        category,
        price: parseFloat(price),
        stock: parseInt(stock) || 0,
        color,
        isFeatured: false
      }
    });

    res.status(201).json(sweet);
  } catch (error) {
    console.error('Create sweet error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateSweet = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array() });
    }

    const { id } = req.params;
    const updateData: any = {};

    if (req.body.name) updateData.name = req.body.name;
    if (req.body.description !== undefined) updateData.description = req.body.description;
    if (req.body.category) updateData.category = req.body.category;
    if (req.body.price !== undefined) updateData.price = parseFloat(req.body.price);
    if (req.body.stock !== undefined) updateData.stock = parseInt(req.body.stock);
    if (req.body.color) updateData.color = req.body.color;

    const sweet = await prisma.sweet.update({
      where: { id: parseInt(id) },
      data: updateData
    });

    res.json(sweet);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Sweet not found' });
    }
    console.error('Update sweet error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteSweet = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.sweet.delete({
      where: { id: parseInt(id) }
    });

    res.json({ message: 'Sweet deleted successfully' });
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Sweet not found' });
    }
    console.error('Delete sweet error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const restockSweet = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array() });
    }

    const { id } = req.params;
    const { quantity } = req.body;

    const sweet = await prisma.sweet.update({
      where: { id: parseInt(id) },
      data: {
        stock: {
          increment: parseInt(quantity)
        }
      }
    });

    res.json(sweet);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Sweet not found' });
    }
    console.error('Restock sweet error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const purchaseSweet = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Atomic decrement with stock check
    const sweet = await prisma.sweet.findUnique({
      where: { id: parseInt(id) }
    });

    if (!sweet) {
      return res.status(404).json({ error: 'Sweet not found' });
    }

    if (sweet.stock <= 0) {
      return res.status(400).json({ error: 'Out of stock' });
    }

    // Use Prisma's atomic decrement
    const updatedSweet = await prisma.sweet.update({
      where: { id: parseInt(id) },
      data: {
        stock: {
          decrement: 1
        }
      }
    });

    res.json(updatedSweet);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Sweet not found' });
    }
    console.error('Purchase sweet error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const featureSweet = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Use Prisma transaction to unfeature all others and feature this one
    const result = await prisma.$transaction([
      // Unfeature all sweets
      prisma.sweet.updateMany({
        where: { isFeatured: true },
        data: { isFeatured: false }
      }),
      // Feature this sweet
      prisma.sweet.update({
        where: { id: parseInt(id) },
        data: { isFeatured: true }
      })
    ]);

    res.json(result[1]);
  } catch (error: any) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Sweet not found' });
    }
    console.error('Feature sweet error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

