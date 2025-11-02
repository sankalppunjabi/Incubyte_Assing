import request from 'supertest';
import { PrismaClient } from '@prisma/client';
import app from '../index';
import prisma from '../utils/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key';

describe('Admin API', () => {
  let userToken: string;
  let adminToken: string;
  let testSweetId: number;

  beforeEach(async () => {
    // Clean up database
    await prisma.sweet.deleteMany({});
    await prisma.user.deleteMany({});

    // Create a regular user
    const userResponse = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'user@example.com',
        password: 'password123',
        name: 'Test User'
      });
    userToken = userResponse.body.token;

    // Create an admin user
    const adminUser = await prisma.user.create({
      data: {
        email: 'admin@example.com',
        password: 'hashedpassword',
        name: 'Admin User',
        role: 'ADMIN'
      }
    });

    adminToken = jwt.sign(
      { userId: adminUser.id, email: adminUser.email, role: adminUser.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Create a test sweet
    const sweet = await prisma.sweet.create({
      data: {
        name: 'Test Sweet',
        description: 'A test sweet',
        category: 'Candy',
        price: 5.00,
        stock: 20,
        color: 'red',
        isFeatured: false
      }
    });
    testSweetId = sweet.id;
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('POST /api/sweets (Admin only)', () => {
    it('should create a new sweet as admin', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'New Sweet',
          description: 'A new sweet',
          category: 'Chocolate',
          price: 3.50,
          stock: 10,
          color: 'blue'
        })
        .expect(201);

      expect(response.body.name).toBe('New Sweet');
      expect(response.body.category).toBe('Chocolate');
      expect(response.body.price).toBe(3.50);
      expect(response.body.stock).toBe(10);
      expect(response.body.color).toBe('blue');
    });

    it('should return 403 for regular user', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'New Sweet',
          category: 'Chocolate',
          price: 3.50,
          stock: 10,
          color: 'blue'
        })
        .expect(403);

      expect(response.body.error).toBeDefined();
    });

    it('should return 401 without token', async () => {
      await request(app)
        .post('/api/sweets')
        .send({
          name: 'New Sweet',
          category: 'Chocolate',
          price: 3.50,
          stock: 10,
          color: 'blue'
        })
        .expect(401);
    });
  });

  describe('PUT /api/sweets/:id (Admin only)', () => {
    it('should update a sweet as admin', async () => {
      const response = await request(app)
        .put(`/api/sweets/${testSweetId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Updated Sweet',
          price: 6.00,
          stock: 25
        })
        .expect(200);

      expect(response.body.name).toBe('Updated Sweet');
      expect(response.body.price).toBe(6.00);
      expect(response.body.stock).toBe(25);
    });

    it('should return 403 for regular user', async () => {
      await request(app)
        .put(`/api/sweets/${testSweetId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Updated Sweet'
        })
        .expect(403);
    });

    it('should return 404 for non-existent sweet', async () => {
      await request(app)
        .put('/api/sweets/99999')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Updated Sweet'
        })
        .expect(404);
    });
  });

  describe('DELETE /api/sweets/:id (Admin only)', () => {
    it('should delete a sweet as admin', async () => {
      await request(app)
        .delete(`/api/sweets/${testSweetId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(200);

      // Verify it's deleted
      const sweet = await prisma.sweet.findUnique({
        where: { id: testSweetId }
      });
      expect(sweet).toBeNull();
    });

    it('should return 403 for regular user', async () => {
      await request(app)
        .delete(`/api/sweets/${testSweetId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .expect(403);
    });
  });

  describe('POST /api/sweets/:id/restock (Admin only)', () => {
    it('should restock a sweet as admin', async () => {
      const response = await request(app)
        .post(`/api/sweets/${testSweetId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ quantity: 10 })
        .expect(200);

      expect(response.body.stock).toBe(30); // 20 + 10
    });

    it('should return 403 for regular user', async () => {
      await request(app)
        .post(`/api/sweets/${testSweetId}/restock`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ quantity: 10 })
        .expect(403);
    });
  });

  describe('POST /api/sweets/:id/purchase (User only)', () => {
    it('should purchase a sweet and decrement stock atomically', async () => {
      const initialStock = 20;
      const response = await request(app)
        .post(`/api/sweets/${testSweetId}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .expect(200);

      expect(response.body.stock).toBe(initialStock - 1);

      // Verify stock was decremented
      const sweet = await prisma.sweet.findUnique({
        where: { id: testSweetId }
      });
      expect(sweet?.stock).toBe(initialStock - 1);
    });

    it('should return 400 if stock is 0', async () => {
      // Set stock to 0
      await prisma.sweet.update({
        where: { id: testSweetId },
        data: { stock: 0 }
      });

      await request(app)
        .post(`/api/sweets/${testSweetId}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .expect(400);
    });

    it('should return 401 without token', async () => {
      await request(app)
        .post(`/api/sweets/${testSweetId}/purchase`)
        .expect(401);
    });
  });

  describe('POST /api/sweets/:id/feature (Admin only, with transaction)', () => {
    it('should feature a sweet and unfeature others in transaction', async () => {
      // Create another featured sweet
      const featuredSweet = await prisma.sweet.create({
        data: {
          name: 'Featured Sweet',
          category: 'Candy',
          price: 5.00,
          stock: 10,
          color: 'green',
          isFeatured: true
        }
      });

      const response = await request(app)
        .post(`/api/sweets/${testSweetId}/feature`)
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(200);

      expect(response.body.isFeatured).toBe(true);

      // Verify the other sweet is unfeatured
      const otherSweet = await prisma.sweet.findUnique({
        where: { id: featuredSweet.id }
      });
      expect(otherSweet?.isFeatured).toBe(false);
    });

    it('should return 403 for regular user', async () => {
      await request(app)
        .post(`/api/sweets/${testSweetId}/feature`)
        .set('Authorization', `Bearer ${userToken}`)
        .expect(403);
    });
  });
});

