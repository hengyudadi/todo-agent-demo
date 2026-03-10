const request = require('supertest');
const { app } = require('../src/app');

// Helper to generate unique username
const uniqueUsername = (base) => `${base}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

describe('Todo API', () => {
  let authToken;
  let userId;

  beforeEach(async () => {
    // Register and login to get auth token
    const registerRes = await request(app)
      .post('/api/auth/register')
      .send({
        username: uniqueUsername('todouser'),
        password: 'password123'
      });

    authToken = registerRes.body.data.token;
    userId = registerRes.body.data.user.id;
  });

  describe('POST /api/todos', () => {
    it('should create a new todo', async () => {
      const res = await request(app)
        .post('/api/todos')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Test Todo', description: 'Test Description' });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('Test Todo');
      expect(res.body.data.completed).toBe(false);
    });

    it('should fail without title', async () => {
      const res = await request(app)
        .post('/api/todos')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ description: 'No title' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should fail without auth token', async () => {
      const res = await request(app)
        .post('/api/todos')
        .send({ title: 'Test Todo' });

      expect(res.status).toBe(401);
    });
  });

  describe('GET /api/todos', () => {
    beforeEach(async () => {
      // Create some test todos
      await request(app)
        .post('/api/todos')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Todo 1' });

      await request(app)
        .post('/api/todos')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Todo 2' });
    });

    it('should get all todos', async () => {
      const res = await request(app)
        .get('/api/todos')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.length).toBeGreaterThanOrEqual(2);
    });

    it('should filter by completed status', async () => {
      const res = await request(app)
        .get('/api/todos?completed=false')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  describe('GET /api/todos/:id', () => {
    let todoId;

    beforeEach(async () => {
      const res = await request(app)
        .post('/api/todos')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Test Todo' });

      todoId = res.body.data.id;
    });

    it('should get a single todo', async () => {
      const res = await request(app)
        .get(`/api/todos/${todoId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.id).toBe(todoId);
    });

    it('should return 404 for non-existent todo', async () => {
      const res = await request(app)
        .get('/api/todos/99999')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });

  describe('PUT /api/todos/:id', () => {
    let todoId;

    beforeEach(async () => {
      const res = await request(app)
        .post('/api/todos')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Test Todo' });

      todoId = res.body.data.id;
    });

    it('should update a todo', async () => {
      const res = await request(app)
        .put(`/api/todos/${todoId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Updated Todo', completed: true });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('Updated Todo');
      expect(res.body.data.completed).toBe(true);
    });
  });

  describe('DELETE /api/todos/:id', () => {
    let todoId;

    beforeEach(async () => {
      const res = await request(app)
        .post('/api/todos')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Test Todo' });

      todoId = res.body.data.id;
    });

    it('should delete a todo', async () => {
      const res = await request(app)
        .delete(`/api/todos/${todoId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);

      // Verify it's deleted
      const getRes = await request(app)
        .get(`/api/todos/${todoId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(getRes.status).toBe(404);
    });
  });

  describe('PATCH /api/todos/:id/toggle', () => {
    let todoId;

    beforeEach(async () => {
      const res = await request(app)
        .post('/api/todos')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Test Todo' });

      todoId = res.body.data.id;
    });

    it('should toggle todo completion', async () => {
      const res = await request(app)
        .patch(`/api/todos/${todoId}/toggle`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.data.completed).toBe(true);

      // Toggle again
      const res2 = await request(app)
        .patch(`/api/todos/${todoId}/toggle`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res2.body.data.completed).toBe(false);
    });
  });
});