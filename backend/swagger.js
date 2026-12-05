
const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "GlobalHire API",
            version: "1.0.0",
            description: "API documentation for the GlobalHire platform"
        },
        servers: [
            {
                url: "http://localhost:3000",
                description: "Local development server"
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            }
        }
    },
    apis: [path.join(__dirname, "server.js")]
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
