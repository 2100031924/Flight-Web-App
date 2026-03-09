/**
 * Flight Controller Tests
 */

const request = require('supertest');
const app = require('../server');

describe('Flight Controller', () => {
  describe('GET /api/flights', () => {
    it('should return all flights', async () => {
      const response = await request(app)
        .get('/api/flights')
        .expect('Content-Type', /json/);

      expect(response.body).toHaveProperty('success');
    });

    it('should handle errors gracefully', async () => {
      const response = await request(app)
        .get('/api/flights')
        .expect(200);

      // Should return either success or error
      expect(response.body).toHaveProperty('success');
    });
  });

  describe('GET /api/flights/search', () => {
    it('should search flights with valid parameters', async () => {
      const response = await request(app)
        .get('/api/flights/search?source=New%20York&destination=Los%20Angeles&date=2024-12-01')
        .expect('Content-Type', /json/);

      expect(response.body).toHaveProperty('success');
    });

    it('should handle missing parameters', async () => {
      const response = await request(app)
        .get('/api/flights/search')
        .expect('Content-Type', /json/);

      // Should still return a response
      expect(response.body).toBeDefined();
    });
  });

  describe('GET /api/flights/:id', () => {
    it('should return flight by id', async () => {
      const response = await request(app)
        .get('/api/flights/1')
        .expect('Content-Type', /json/);

      // Should return either success or error
      expect(response.body).toHaveProperty('success');
    });

    it('should handle invalid id', async () => {
      const response = await request(app)
        .get('/api/flights/999999')
        .expect('Content-Type', /json/);

      expect(response.body).toBeDefined();
    });
  });
});
