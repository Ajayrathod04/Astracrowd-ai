const request = require("supertest");
const app = require("../server");

describe("API Endpoints", () => {
  test("GET /health returns 200 OK", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  test("GET /stadiums returns a list of stadiums", async () => {
    const res = await request(app).get("/stadiums");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty("name");
  });

  test("POST /ask-ai with invalid input returns 400", async () => {
    const res = await request(app).post("/ask-ai").send({ prompt: "" });
    expect(res.statusCode).toBe(400);
  });

  test("POST /ask-ai with too long input returns 400", async () => {
    const longPrompt = "a".repeat(501);
    const res = await request(app).post("/ask-ai").send({ prompt: longPrompt });
    expect(res.statusCode).toBe(400);
  });
});
