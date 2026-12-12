
const { test } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

const app = require("../server");
const swaggerSpec = require("../swagger");

// Test 1: Swagger specification should load correctly
test("Swagger specification should load correctly", () => {
    assert.ok(swaggerSpec);
    assert.equal(swaggerSpec.openapi, "3.0.0");
    assert.equal(swaggerSpec.info.title, "GlobalHire API");
});

// Test 2: Important API routes should be documented
test("Swagger should document important API routes", () => {
    const paths = swaggerSpec.paths;

    assert.ok(paths["/api/health"]);
    assert.ok(paths["/api/jobs"]);
    assert.ok(paths["/api/jobs/{id}"]);
    assert.ok(paths["/api/auth/register"]);
    assert.ok(paths["/api/auth/login"]);
    assert.ok(paths["/api/auth/me"]);
    assert.ok(paths["/api/search"]);
    assert.ok(paths["/api/jobs/recommendations"]);
});

// Test 3: Jobs API response schema should be correct
test("GET /api/jobs Swagger schema should contain correct fields", () => {
    const schema =
        swaggerSpec.paths["/api/jobs"]
            .get.responses["200"]
            .content["application/json"].schema;

    assert.equal(schema.type, "object");
    assert.equal(schema.properties.status.type, "string");
    assert.equal(schema.properties.data.type, "array");
    assert.equal(schema.properties.pagination.type, "object");

    const jobProperties = schema.properties.data.items.properties;

    assert.equal(jobProperties.is_saved.type, "boolean");

    const paginationProperties = schema.properties.pagination.properties;

    assert.equal(paginationProperties.currentPage.type, "integer");
    assert.equal(paginationProperties.limit.type, "integer");
    assert.equal(paginationProperties.totalJobs.type, "integer");
    assert.equal(paginationProperties.totalPages.type, "integer");
    assert.equal(paginationProperties.hasNextPage.type, "boolean");
    assert.equal(paginationProperties.hasPreviousPage.type, "boolean");
});

// Test 4: Pagination constraints should be documented
test("GET /api/jobs should document pagination limits", () => {
    const parameters = swaggerSpec.paths["/api/jobs"].get.parameters;

    const page = parameters.find(parameter => parameter.name === "page");
    const limit = parameters.find(parameter => parameter.name === "limit");

    assert.ok(page);
    assert.equal(page.schema.minimum, 1);

    assert.ok(limit);
    assert.equal(limit.schema.minimum, 1);
    assert.equal(limit.schema.maximum, 100);
});

// Test 5: Swagger JSON endpoint should return the specification
test("GET /api-docs.json should return Swagger documentation", async () => {
    const response = await request(app).get("/api-docs.json");

    assert.equal(response.status, 200);
    assert.equal(response.body.openapi, "3.0.0");
    assert.equal(response.body.info.title, "GlobalHire API");
    assert.ok(response.body.paths["/api/jobs"]);
});
