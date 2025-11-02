import request from 'supertest';
import { PrismaClient } from '@prisma/client';
import app from '../index';
import prisma from '../utils/prisma';

describe('Sweets API', () => {
  let authToken: string;
  let adminToken: string;

  beforeEach(async () => {
    // Clean up database
    await prisma.sweet.deleteMany({});
    await prisma.user.deleteMany({});

    // Create a regular user for auth
    const userResponse = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'user@example.com',
        password: 'password123',
        name: 'Test User'
      });
    authToken = userResponse.body.token;

    // Create an admin user
    const adminUser = await prisma.user.create({
      data: {
        email: 'admin@example.com',
        password: 'hashedpassword',
        name: 'Admin User',
        role: 'ADMIN'
      }
    });

    // Manually generate token for admin (using same JWT logic)
    const jwt = require('jsonwebtoken');
    adminToken = jwt.sign(
      { userId: adminUser.id, email: adminUser.email, role: adminUser.role },
      process.env.JWT_SECRET || 'fallback-secret-key',
      { expiresIn: '7d' }
    );

    // Create some test sweets
    await prisma.sweet.createMany({
      data: [
        {
          name: 'Red Gummy Bear',
          description: 'Cherry flavored gummy bear',
          category: 'Gummies',
          price: 2.50,
          stock: 15,
          color: 'red',
          isFeatured: true
        },
        {
          name: 'Blue Jelly Bean',
          description: 'Blueberry flavored jelly bean',
          category: 'Jelly Beans',
          price: 1.75,
          stock: 30,
          color: 'blue',
          isFeatured: false
        },
        {
          name: 'Green Lollipop',
          description: 'Mint flavored lollipop',
          category: 'Lollipops',
          price: 1.00,
          stock: 5,
          color: 'green',
          isFeatured: false
        }
      ]
    });
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('GET /api/sweets', () => {
    it('should return all sweets without authentication', async () => {
      const response = await request(app)
        .get('/api/sweets')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(3);
      expect(response.body[0]).toHaveProperty('name');
      expect(response.body[0]).toHaveProperty('price');
      expect(response.body[0]).toHaveProperty('stock');
      expect(response.body[0]).toHaveProperty('color');
      expect(response.body[0]).toHaveProperty('isFeatured');
    });

    it('should return sweets with authenticated user', async () => {
      const response = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(3);
    });
  });

  describe('GET /api/sweets/search', () => {
    it('should return all sweets when no query parameters provided', async () => {
      const response = await request(app)
        .get('/api/sweets/search')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(3);
    });

    it('should filter sweets by color', async () => {
      const response = await request(app)
        .get('/api/sweets/search?color=red')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(1);
      expect(response.body[0].color).toBe('red');
      expect(response.body[0].name).toBe('Red Gummy Bear');
    });

    it('should filter sweets by name (case insensitive)', async () => {
      const response = await request(app)
        .get('/api/sweets/search?q=gummy')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(1);
      expect(response.body[0].name).toContain('Gummy');
    });

    it('should filter sweets by category', async () => {
      const response = await request(app)
        .get('/api/sweets/search?category=Gummies')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(1);
      expect(response.body[0].category).toBe('Gummies');
    });

    it('should search sweets by category in query string', async () => {
      const response = await request(app)
        .get('/api/sweets/search?q=Jelly')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(1);
      expect(response.body[0].category).toContain('Jelly');
    });

    it('should combine color and name filters', async () => {
      const response = await request(app)
        .get('/api/sweets/search?color=blue&q=bean')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(1);
      expect(response.body[0].color).toBe('blue');
      expect(response.body[0].name).toContain('Bean');
    });

    it('should return empty array when no matches found', async () => {
      const response = await request(app)
        .get('/api/sweets/search?color=yellow')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(0);
    });
  });
});

