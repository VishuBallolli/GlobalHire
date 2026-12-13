
const { test } = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const request = require("supertest");

const app = express();

app.use(express.json());

// Route for testing unexpected errors.
app.get("/test-error", (req, res, next) => {
    next(new Error("Database connection details"));
});

// Route for testing custom HTTP error status codes.
app.get("/test-custom-error", (req, res, next) => {
    const error = new Error("Resource not found");
    error.statusCode = 404;
    next(error);
});

// Route for testing malformed JSON.
app.post("/test-error", (req, res) => {
    res.json({ status: "success" });
});

// Centralized error handler.
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            status: "error",
            message: "Invalid JSON request body"
        });
    }

    if (res.headersSent) {
        return next(err);
    }

    const statusCode = err.statusCode || err.status;

    const validStatusCode =
        Number.isInteger(statusCode) &&
        statusCode >= 400 &&
        statusCode <= 599;

    const finalStatusCode = validStatusCode ? statusCode : 500;

    return res.status(finalStatusCode).json({
        status: "error",
        message: "An unexpected error occurred"
    });
});

// Test 1: Unexpected errors return a safe 500 response.
test("Unexpected errors should return a safe 500 response", async () => {
    const response = await request(app).get("/test-error");

    assert.equal(response.status, 500);
    assert.equal(response.body.status, "error");
    assert.equal(response.body.message, "An unexpected error occurred");

    assert.equal(
        JSON.stringify(response.body).includes("Database connection details"),
        false
    );
});

// Test 2: Malformed JSON returns a 400 response.
test("Malformed JSON should return a 400 response", async () => {
    const response = await request(app)
        .post("/test-error")
        .set("Content-Type", "application/json")
        .send("{ invalid json");

    assert.equal(response.status, 400);
    assert.equal(response.body.status, "error");
    assert.equal(response.body.message, "Invalid JSON request body");
});

// Test 3: Custom HTTP status codes are respected.
test("Custom error status codes should be respected", async () => {
    const response = await request(app).get("/test-custom-error");

    assert.equal(response.status, 404);
    assert.equal(response.body.status, "error");
    assert.equal(
        response.body.message,
        "An unexpected error occurred"
    );
});
