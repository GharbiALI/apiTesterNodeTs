import request from "supertest";
import app from "../src/app";
import { users } from "../src/db/memoryDB";

describe("User API Integration Tests", () => {
  beforeEach(() => {
    users.length = 0;
    users.push({ id: 1, name: "ali", email: "ali@example.com" });
  });

  describe("GET /users", () => {
    it("should return all users (Happy Path)", async () => {
      // given (beforeEach)

      // when
      const res = await request(app).get("/users");

      // then
      expect(res.statusCode).toBe(200);
      expect(res.body.length).toBe(1);
    });
  });

  describe("GET /users/:id", () => {
    it("should return a single user ", async () => {
      // given
      const targetId = "1";

      // when
      const res = await request(app).get(`/users/${targetId}`);

      // then
      expect(res.statusCode).toBe(200);
      expect(res.body.name).toBe("ali");
      expect(res.body.email).toBe("ali@example.com");

    });

    it("should return 404 if user is not found ", async () => {
      // given
      const wrongId = "999";

      // when
      const res = await request(app).get(`/users/${wrongId}`);

      // then
      expect(res.statusCode).toBe(404);
      expect(res.body.message).toBe("User not found");
    });
  });

  describe("POST /users", () => {
    it("should create a new user", async () => {
      // given
      const newUser = { name: "Gharbi", email: "gharbi@test.com" };

      // when
      const res = await request(app).post("/users").send(newUser);

      // then
      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty("id");
      expect(res.body.name).toBe("Gharbi");
      expect(res.body.email).toBe("gharbi@test.com");
    });

    it("should return 400 if name is missing ", async () => {
      // given
      const invalidUser = { email: "noname@test.com" };

      // when
      const res = await request(app).post("/users").send(invalidUser);

      // then
      expect(res.statusCode).toBe(400);
    });
  });


  describe("PUT /users/:id", () => {
    it("should update the entire user ", async () => {
      // given
      const updateData = { name: "ahmed", email: "new-email@test.com" };
      const targetId = "1";

      // when
      const res = await request(app).put(`/users/${targetId}`).send(updateData);

      // then
      expect(res.statusCode).toBe(200);
      expect(res.body.name).toBe("ahmed");
      expect(res.body.email).toBe("new-email@test.com");

    });

    it("should return 404 for non-existent user ", async () => {
      // given
      const wrongId = "999";
      const newUser = { name: "X", email: "x@test.com" };


      // when
      const res = await request(app)
        .put(`/users/${wrongId}`)
        .send(newUser);

      // then
      expect(res.statusCode).toBe(404);
    });
  });


  describe("PATCH /users/:id", () => {
    it("should update only the name (Happy Path)", async () => {
      // given
      const partialUpdate = { name: "sami" };
      const targetId = "1";

      // when
      const res = await request(app).patch(`/users/${targetId}`).send(partialUpdate);

      // then
      expect(res.statusCode).toBe(200);
      expect(res.body.name).toBe("sami");
      expect(res.body.email).toBe("ali@example.com");
    });
    it("should return 404 for non-existent user ", async () => {
      // given
      const wrongId = "999";
      const updateData = { name: "Ghost" };

      // when
      const res = await request(app)
        .patch(`/users/${wrongId}`)
        .send(updateData);

      // then
      expect(res.statusCode).toBe(404);
      expect(res.body.message).toBe("User not found");
    });
  });


  describe("DELETE /users/:id", () => {
    it("should delete a user and return 204 ", async () => {
      // given
      const idToDelete = "1";

      // when
      const res = await request(app).delete(`/users/${idToDelete}`);

      // then
      expect(res.statusCode).toBe(204);
      expect(users.length).toBe(0);
    });

    it("should return 404 when deleting non-existent user ", async () => {
      // given
      const wrongId = "999";

      // when
      const res = await request(app).delete(`/users/${wrongId}`);

      // then
      expect(res.statusCode).toBe(404);
      expect(res.body.message).toBe("User not found");
    });
  });
});
