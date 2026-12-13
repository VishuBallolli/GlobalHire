require("dotenv").config({ path: __dirname + "/.env" });
const express = require("express");
const pool = require("./db");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const app = express();
app.use(express.json({ strict: false }));
const swaggerSpec = require("./swagger");

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get("/api-docs.json", (req, res) => {
    res.json(swaggerSpec);
});


app.use(express.static(path.join(__dirname, "../frontend")));

const PORT = 3000;

/**
 * Validates that a job ID is a positive integer.
 */



async function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            status: "error",
            message: "Authentication token required"
        });
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
        return res.status(401).json({
            status: "error",
            message: "Authentication token required"
        });
    }

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({
            status: "error",
            message: "Authentication is not configured"
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                issuer: "globalhire",
                audience: "globalhire-users"
            }
        );

        const [users] = await pool.execute(
            "SELECT id, email, role FROM users WHERE id = ?",
            [decoded.sub]
        );

        if (users.length === 0) {
            return res.status(401).json({
                status: "error",
                message: "User account not found"
            });
        }

        req.user = {
            id: users[0].id,
            email: users[0].email,
            role: users[0].role
        };

        return next();

    } catch (error) {
        if (
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError" ||
            error.name === "NotBeforeError"
        ) {
            return res.status(401).json({
                status: "error",
                message: "Invalid or expired authentication token"
            });
        }

        console.error("Authentication failed:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Unable to authenticate user"
        });
    }
}


function optionalAuthenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;

    // Allow guests to browse jobs without a token
    if (!authHeader) {
        req.user = null;
        return next();
    }

    // If a token exists, validate it normally
    return authenticateToken(req, res, next);
}


function authorizeAdmin(req, res, next) {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            status: "error",
            message: "Admin access required"
        });
    }

    next();
}

function validateJobId(id) {
    const numId = Number(id);

    if (!Number.isSafeInteger(numId) || numId <= 0) {
        return {
            status: 400,
            json: {
                status: "error",
                message: "Job ID must be a positive integer"
            }
        };
    }

    return null;
}


/**
 * @swagger
 * /api/auth/me:
 *   get:
 *     summary: Get authenticated user profile
 *     description: Returns the profile of the currently authenticated user.
 *     tags:
 *       - Authentication
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Authentication verified successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Authentication verified
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 1
 *                     name:
 *                       type: string
 *                       example: Vishwanath
 *                     email:
 *                       type: string
 *                       format: email
 *                       example: user@example.com
 *       401:
 *         description: Missing, invalid, or expired authentication token
 *       404:
 *         description: User not found
 *       500:
 *         description: Authentication configuration failure or unable to load user profile
 */


app.get("/api/auth/me", authenticateToken, async (req, res) => {
    try {
        const [users] = await pool.execute(
            "SELECT id, name, email FROM users WHERE id = ?",
            [req.user.id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "User not found"
            });
        }

        return res.status(200).json({
            status: "success",
            message: "Authentication verified",
            data: {
                id: users[0].id,
                name: users[0].name,
                email: users[0].email
            }
        });
    } catch (error) {
        console.error("Profile lookup failed:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Unable to load user profile"
        });
    }
});




app.get("/", function(req, res) {
    res.send("Welcome to GlobalHire Backend!");
});



/**
 * @swagger
 * /api/jobs:
 *   get:
 *     summary: Get all jobs
 *     description: Retrieve jobs with pagination, sorting, and filtering.
 *     tags:
 *       - Jobs
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *         description: Number of jobs per page (maximum 100)
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [id, title, salary, country]
 *         description: Column used for sorting
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *         description: Sorting order
 *       - in: query
 *         name: country
 *         schema:
 *           type: string
 *         description: Filter jobs by country
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         description: Search jobs by title
 *       - in: query
 *         name: minSalary
 *         schema:
 *           type: number
 *         description: Minimum salary
 *       - in: query
 *         name: maxSalary
 *         schema:
 *           type: number
 *         description: Maximum salary
 *     responses:
 *       200:
 *         description: Jobs retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       title:
 *                         type: string
 *                         example: Backend Developer
 *                       country:
 *                         type: string
 *                         example: India
 *                       salary:
 *                         type: number
 *                         nullable: true
 *                         example: 50000
 *                       is_saved:
 *                         type: boolean
 *                         example: false
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     currentPage:
 *                       type: integer
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       example: 10
 *                     totalJobs:
 *                       type: integer
 *                       example: 7
 *                     totalPages:
 *                       type: integer
 *                       example: 1
 *                     hasNextPage:
 *                       type: boolean
 *                       example: false
 *                     hasPreviousPage:
 *                       type: boolean
 *                       example: false
 *       400:
 *         description: Invalid query parameters
 *       500:
 *         description: Internal server error
 */



app.get("/api/jobs", optionalAuthenticateToken, async function(req, res, next) {
    try {
        const { page, limit, sortBy, order, country, title, minSalary, maxSalary } = req.query;

        const allowedSortColumns = ["id", "title", "salary", "country"];

        const sortColumn = sortBy ?? "id";
        const sortOrder = (order ?? "asc").toLowerCase();

        if (
            typeof sortColumn !== "string" ||
            !allowedSortColumns.includes(sortColumn) ||
            typeof sortOrder !== "string" ||
            !["asc", "desc"].includes(sortOrder)
        ) {
            return res.status(400).json({
                status: "error",
                message: "Invalid sorting column or order"
            });
        }

     let sql = `
    SELECT
        jobs.id,
        jobs.title,
        jobs.country,
        jobs.salary,
        EXISTS (
            SELECT 1
            FROM saved_jobs
            WHERE saved_jobs.job_id = jobs.id
            AND saved_jobs.user_id = ?
        ) AS is_saved
    FROM jobs
    WHERE 1=1
`;

let params = [req.user ? req.user.id : 0];

        if (country !== undefined) {
            if (typeof country !== "string" || !country.trim()) {
                return res.status(400).json({
                    status: "error",
                    message: "Country must be a non-empty string"
                });
            }

            sql += " AND country = ?";
            params.push(country.trim());
        }

        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({
                    status: "error",
                    message: "Title must be a non-empty string"
                });
            }

            sql += " AND title LIKE ?";
            params.push(`%${title.trim()}%`);
        }

        if (minSalary !== undefined) {
            const minimum = Number(minSalary);

            if (!Number.isFinite(minimum) || minimum < 0) {
                return res.status(400).json({
                    status: "error",
                    message: "minSalary must be a non-negative number"
                });
            }

            sql += " AND salary >= ?";
            params.push(minimum);
        }

        if (maxSalary !== undefined) {
            const maximum = Number(maxSalary);

            if (!Number.isFinite(maximum) || maximum < 0) {
                return res.status(400).json({
                    status: "error",
                    message: "maxSalary must be a non-negative number"
                });
            }

            sql += " AND salary <= ?";
            params.push(maximum);
        }

        if (minSalary !== undefined && maxSalary !== undefined) {
            if (Number(minSalary) > Number(maxSalary)) {
                return res.status(400).json({
                    status: "error",
                    message: "minSalary cannot be greater than maxSalary"
                });
            }
        }

const currentPage = Number(page ?? 1);
const pageLimit = Number(limit ?? 10);

if (
    !Number.isInteger(currentPage) ||
    !Number.isInteger(pageLimit) ||
    currentPage < 1 ||
    pageLimit < 1 ||
    pageLimit > 100
) {
    return res.status(400).json({
        status: "error",
        message: "Page and limit must be positive integers. Limit cannot exceed 100."
    });
}

// Count total jobs matching the filters
const countSql = sql.replace(
    /SELECT[\s\S]*?FROM jobs/,
    "SELECT COUNT(*) AS totalJobs FROM jobs"
);

const countParams = params.slice(1);

const [[countResult]] = await pool.query(countSql, countParams);

const totalJobs = Number(countResult.totalJobs);


const offset = (currentPage - 1) * pageLimit;

sql += ` ORDER BY ${sortColumn} ${sortOrder.toUpperCase()}`;
sql += " LIMIT ? OFFSET ?";

params.push(pageLimit, offset);

        const [rows] = await pool.query(sql, params);

     const totalPages = Math.ceil(totalJobs / pageLimit);

res.json({
    status: "success",
    data: rows.map((row) => ({
        ...row,
        is_saved: Boolean(row.is_saved)
    })),
    pagination: {
        currentPage,
        limit: pageLimit,
        totalJobs,
        totalPages,
        hasNextPage: currentPage < totalPages,
        hasPreviousPage: currentPage > 1
    }
});
    } catch (error) {
        next(error);
    }
});

/**
 * Save a job for the authenticated user
 */
app.post("/api/jobs/:id/save", authenticateToken, async (req, res) => {
    try {
        const userId = req.user.id;
        const jobId = Number(req.params.id);

        if (!Number.isInteger(jobId) || jobId <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Invalid job ID"
            });
        }

        const [jobs] = await pool.query(
            "SELECT id FROM jobs WHERE id = ?",
            [jobId]
        );

        if (jobs.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Job not found"
            });
        }

        await pool.query(
            "INSERT INTO saved_jobs (user_id, job_id) VALUES (?, ?)",
            [userId, jobId]
        );

        return res.status(201).json({
            status: "success",
            message: "Job saved successfully"
        });
    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                status: "error",
                message: "Job already saved"
            });
        }

        console.error("Save job error:", error);

        return res.status(500).json({
            status: "error",
            message: "Failed to save job"
        });
    }
});


/**
 * Get saved jobs for the authenticated user
 */
app.get("/api/jobs/saved", authenticateToken, async (req, res) => {
    try {
        const userId = req.user.id;

        const [savedJobs] = await pool.query(
            `SELECT jobs.id, jobs.title, jobs.country, jobs.salary,
                    saved_jobs.created_at AS saved_at
             FROM saved_jobs
             INNER JOIN jobs ON saved_jobs.job_id = jobs.id
             WHERE saved_jobs.user_id = ?
             ORDER BY saved_jobs.created_at DESC`,
            [userId]
        );

        return res.status(200).json({
            status: "success",
            data: savedJobs
        });
    } catch (error) {
        console.error("Get saved jobs error:", error);

        return res.status(500).json({
            status: "error",
            message: "Failed to retrieve saved jobs"
        });
    }
});


/**
 * Remove a saved job
 */
app.delete("/api/jobs/:id/save", authenticateToken, async (req, res) => {
    try {
        const userId = req.user.id;
        const jobId = Number(req.params.id);

        if (!Number.isInteger(jobId) || jobId <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Invalid job ID"
            });
        }

        const [result] = await pool.query(
            "DELETE FROM saved_jobs WHERE user_id = ? AND job_id = ?",
            [userId, jobId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: "error",
                message: "Saved job not found"
            });
        }

        return res.status(200).json({
            status: "success",
            message: "Saved job removed successfully"
        });
    } catch (error) {
        console.error("Remove saved job error:", error);

        return res.status(500).json({
            status: "error",
            message: "Failed to remove saved job"
        });
    }
});


/**
 * @swagger
 * /api/jobs/recommendations:
 *   get:
 *     summary: Get personalized job recommendations
 *     description: Retrieves job matches for the authenticated candidate from the Python recommendation service.
 *     tags:
 *       - Jobs
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Job recommendations retrieved successfully
 *       401:
 *         description: Authentication token missing or invalid
 *       404:
 *         description: Candidate profile not found
 *       500:
 *         description: Recommendation service is not configured
 *       502:
 *         description: Recommendation service unavailable
 *       504:
 *         description: Recommendation service timed out
 */



app.get("/api/jobs/recommendations", authenticateToken, async (req, res) => {
    const userId = req.user.id;
    const internalApiKey = process.env.GLOBALHIRE_INTERNAL_API_KEY;

    if (!internalApiKey) {
        return res.status(500).json({
            status: "error",
            message: "Recommendation service is not configured"
        });
    }

    const pythonUrl = `http://127.0.0.1:8000/candidates/${encodeURIComponent(userId)}/job-matches`;

    try {
        const response = await fetch(pythonUrl, {
            method: "GET",
            headers: {
                "X-Internal-API-Key": internalApiKey
            },
            signal: AbortSignal.timeout(10000)
        });

        if (response.ok) {
            const data = await response.json();
            return res.status(response.status).json(data);
        }

        if (response.status === 404) {
            return res.status(404).json({
                status: "error",
                message: "Candidate profile not found"
            });
        }

        return res.status(502).json({
            status: "error",
            message: "Unable to retrieve job recommendations"
        });
    } catch (error) {
        if (error && error.name === "TimeoutError") {
            return res.status(504).json({
                status: "error",
                message: "Job recommendation service timed out"
            });
        }

        return res.status(502).json({
            status: "error",
            message: "Unable to retrieve job recommendations"
        });
    }
});


/**
 * @swagger
 * /api/jobs/{id}:
 *   get:
 *     summary: Get a job by ID
 *     description: Retrieves details of a specific job using its ID.
 *     tags:
 *       - Jobs
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Job ID
 *     responses:
 *       200:
 *         description: Job retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 title:
 *                   type: string
 *                 country:
 *                   type: string
 *                 salary:
 *                   type: number
 *                   nullable: true
 *       400:
 *         description: Invalid job ID
 *       404:
 *         description: Job not found
 *       500:
 *         description: Internal server error
 */


app.get("/api/jobs/:id", async (req, res, next) => {
    try {
        const validationError = validateJobId(req.params.id);

        if (validationError) {
            return res
                .status(validationError.status)
                .json(validationError.json);
        }

        const jobId = Number(req.params.id);

        const [rows] = await pool.execute(
            "SELECT id, title, country, salary FROM jobs WHERE id = ?",
            [jobId]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Job not found"
            });
        }

        return res.status(200).json(rows[0]);
    } catch (error) {
        next(error);
    }
});



/**
 * @swagger
 * /api/search:
 *   get:
 *     summary: Search jobs
 *     description: Search jobs by optional title and country. Both filters can be used together.
 *     tags:
 *       - Jobs
 *     parameters:
 *       - in: query
 *         name: title
 *         required: false
 *         schema:
 *           type: string
 *         description: Search by job title
 *         example: Backend Developer
 *       - in: query
 *         name: country
 *         required: false
 *         schema:
 *           type: string
 *         description: Search by country
 *         example: India
 *     responses:
 *       200:
 *         description: Matching jobs retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   title:
 *                     type: string
 *                   country:
 *                     type: string
 *                   salary:
 *                     type: number
 *                     nullable: true
 *       400:
 *         description: Title and country must be strings
 *       500:
 *         description: Internal server error
 */


app.get("/api/search", async (req, res, next) => {
    try {
        const { title, country } = req.query;

        // Validate search parameters
        if (
            (title !== undefined && typeof title !== "string") ||
            (country !== undefined && typeof country !== "string")
        ) {
            return res.status(400).json({
                status: "error",
                message: "Title and country must be strings"
            });
        }

        const searchTitle = title?.trim() || undefined;
        const searchCountry = country?.trim() || undefined;

        let sql = "SELECT id, title, country, salary FROM jobs";
        const params = [];
        const conditions = [];

        if (searchTitle) {
            conditions.push("title LIKE ?");
            params.push(`%${searchTitle}%`);
        }

        if (searchCountry) {
            conditions.push("country LIKE ?");
            params.push(`%${searchCountry}%`);
        }

        if (conditions.length > 0) {
            sql += " WHERE " + conditions.join(" AND ");
        }

        sql += " ORDER BY id";

        const [rows] = await pool.query(sql, params);

        return res.status(200).json(rows);
    } catch (error) {
        next(error);
    }
});


/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Check GlobalHire API health
 *     description: Checks whether the GlobalHire backend is running.
 *     tags:
 *       - Health
 *     responses:
 *       200:
 *         description: API is running successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: GlobalHire API is running
 */


app.get("/api/health", function(req, res) {
    res.json({
        status: "success",
        message: "GlobalHire API is running"
    });
});


/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     description: Creates a new user account with a securely hashed password.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *                 example: Vishwanath
 *               email:
 *                 type: string
 *                 format: email
 *                 maxLength: 255
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 8
 *                 maxLength: 72
 *                 example: StrongPass123
 *     responses:
 *       201:
 *         description: Registration successful
 *       400:
 *         description: Invalid request body or input data
 *       409:
 *         description: An account with this email already exists
 *       500:
 *         description: Internal server error
 */


app.post("/api/auth/register", async (req, res, next) => {
    try {
        if (
            req.body === null ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                status: "error",
                message: "Request body must be a JSON object"
            });
        }

        const { name, email, password } = req.body;

        if (
            typeof name !== "string" ||
            name.trim().length < 2 ||
            name.trim().length > 100
        ) {
            return res.status(400).json({
                status: "error",
                message: "Name must be between 2 and 100 characters"
            });
        }

        if (
            typeof email !== "string" ||
            email.trim().length > 255 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            return res.status(400).json({
                status: "error",
                message: "Please provide a valid email address"
            });
        }

        if (
            typeof password !== "string" ||
            password.length < 8 ||
            password.length > 72
        ) {
            return res.status(400).json({
                status: "error",
                message: "Password must be between 8 and 72 characters"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const [existingUsers] = await pool.execute(
            "SELECT id FROM users WHERE email = ?",
            [normalizedEmail]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                status: "error",
                message: "An account with this email already exists"
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const [result] = await pool.execute(
            "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
            [name.trim(), normalizedEmail, passwordHash]
        );

        return res.status(201).json({
            status: "success",
            message: "Registration successful",
            data: {
                id: result.insertId,
                name: name.trim(),
                email: normalizedEmail
            }
        });
    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                status: "error",
                message: "An account with this email already exists"
            });
        }

        next(error);
    }
});


/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login to GlobalHire
 *     description: Authenticates a user and returns a JWT access token.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 maxLength: 255
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 72
 *                 example: yourPassword123
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Login successful
 *                 data:
 *                   type: object
 *                   properties:
 *                     token:
 *                       type: string
 *                       description: JWT access token
 *                     tokenType:
 *                       type: string
 *                       example: Bearer
 *                     expiresIn:
 *                       type: integer
 *                       example: 3600
 *                     user:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: integer
 *                           example: 1
 *                         name:
 *                           type: string
 *                           example: Vishwanath
 *                         email:
 *                           type: string
 *                           format: email
 *                           example: user@example.com
 *       400:
 *         description: Invalid request body, email, or password
 *       401:
 *         description: Invalid email or password
 *       500:
 *         description: Authentication is not configured
 */


app.post("/api/auth/login", async (req, res, next) => {
    try {
        if (
            req.body === null ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                status: "error",
                message: "Request body must be a JSON object"
            });
        }

        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
            email.trim().length > 255
        ) {
            return res.status(400).json({
                status: "error",
                message: "Please provide a valid email address"
            });
        }

        if (
            typeof password !== "string" ||
            password.length === 0 ||
            password.length > 72
        ) {
            return res.status(400).json({
                status: "error",
                message: "Please provide a valid password"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const [users] = await pool.execute(
            "SELECT id, name, email, password_hash FROM users WHERE email = ?",
            [normalizedEmail]
        );

        if (users.length === 0) {
            return res.status(401).json({
                status: "error",
                message: "Invalid email or password"
            });
        }

        const user = users[0];
        const passwordMatches = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatches) {
            return res.status(401).json({
                status: "error",
                message: "Invalid email or password"
            });
        }

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({
                status: "error",
                message: "Authentication is not configured"
            });
        }

        const token = jwt.sign(
            { email: user.email },
            process.env.JWT_SECRET,
            {
                subject: String(user.id),
                expiresIn: "1h",
                issuer: "globalhire",
                audience: "globalhire-users"
            }
        );

        return res.status(200).json({
            status: "success",
            message: "Login successful",
            data: {
                token,
                tokenType: "Bearer",
                expiresIn: 3600,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email
                }
            }
        });
    } catch (error) {
        next(error);
    }
});


/**
 * @swagger
 * /api/jobs:
 *   post:
 *     summary: Create a new job
 *     description: Creates a job. Requires an authenticated admin user.
 *     tags:
 *       - Jobs
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - country
 *             properties:
 *               title:
 *                 type: string
 *                 example: Backend Developer
 *               country:
 *                 type: string
 *                 example: India
 *               salary:
 *                 type: number
 *                 nullable: true
 *                 minimum: 0
 *                 example: 65000
 *     responses:
 *       201:
 *         description: Job created successfully
 *       400:
 *         description: Invalid request body, title, country, or salary
 *       401:
 *         description: Authentication token missing or invalid
 *       403:
 *         description: Admin access required
 *       500:
 *         description: Internal server error
 */


app.post("/api/jobs", authenticateToken, authorizeAdmin, async (req, res, next) => {    try {
        // Ensure the request body is a JSON object.
        if (
            req.body === null ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                status: "error",
                message: "Request body must be a JSON object"
            });
        }

        const { title, country, salary } = req.body;
        if (!title || typeof title !== 'string' || title.trim() === '') {
            return res.status(400).json({
                status: "error",
                message: "Title is required and must be a non-empty string"
            });
        }

        if (!country || typeof country !== 'string' || country.trim() === '') {
            return res.status(400).json({
                status: "error",
                message: "Country is required and must be a non-empty string"
            });
        }

        let salaryValue = null;

        if (salary !== null && salary !== undefined) {
            if (typeof salary === "string") {
                return res.status(400).json({
                    status: "error",
                    message: "Salary must be a number, not a string"
                });
            }

            if (
                typeof salary !== "number" ||
                !Number.isFinite(salary) ||
                salary < 0
            ) {
                return res.status(400).json({
                    status: "error",
                    message: "Salary must be null or a finite, non-negative number"
                });
            }

            salaryValue = salary;
        }

        const [result] = await pool.execute(
            "INSERT INTO jobs (title, country, salary) VALUES (?, ?, ?)",
            [title.trim(), country.trim(), salaryValue]
        );

        return res.status(201).json({
            status: "success",
            message: "Job created successfully",
            data: {
                id: result.insertId,
                title: title.trim(),
                country: country.trim(),
                salary: salaryValue
            }
        });
    } catch (error) {
        next(error);
    }
});


/**
 * @swagger
 * /api/jobs/{id}:
 *   put:
 *     summary: Update an existing job
 *     description: Updates a job. Requires an authenticated admin user.
 *     tags:
 *       - Jobs
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Job ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - country
 *             properties:
 *               title:
 *                 type: string
 *                 example: Backend Developer
 *               country:
 *                 type: string
 *                 example: India
 *               salary:
 *                 type: number
 *                 nullable: true
 *                 minimum: 0
 *                 example: 65000
 *     responses:
 *       200:
 *         description: Job updated successfully
 *       400:
 *         description: Invalid job ID or request data
 *       401:
 *         description: Authentication token missing or invalid
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Job not found
 *       500:
 *         description: Internal server error
 */


app.put("/api/jobs/:id", authenticateToken, authorizeAdmin, async (req, res, next) => {    try {
        const validationError = validateJobId(req.params.id);

        if (validationError) {
            return res.status(validationError.status).json(validationError.json);
        }

        // Ensure the request body is a JSON object.
        if (
            req.body === null ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                status: "error",
                message: "Request body must be a JSON object"
            });
        }

        const jobId = Number(req.params.id);
        const { title, country, salary } = req.body;

        if (!title || typeof title !== "string" || title.trim() === "") {
            return res.status(400).json({
                status: "error",
                message: "Title is required and must be a non-empty string"
            });
        }

        if (!country || typeof country !== "string" || country.trim() === "") {
            return res.status(400).json({
                status: "error",
                message: "Country is required and must be a non-empty string"
            });
        }

        let salaryValue = null;

        if (salary !== null && salary !== undefined) {
            if (typeof salary === "string") {
                return res.status(400).json({
                    status: "error",
                    message: "Salary must be a number, not a string"
                });
            }

            if (
                typeof salary !== "number" ||
                !Number.isFinite(salary) ||
                salary < 0
            ) {
                return res.status(400).json({
                    status: "error",
                    message: "Salary must be null or a finite, non-negative number"
                });
            }

            salaryValue = salary;
        }

        const [existingRows] = await pool.execute(
            "SELECT id FROM jobs WHERE id = ?",
            [jobId]
        );

        if (existingRows.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Job not found"
            });
        }

        await pool.execute(
            "UPDATE jobs SET title = ?, country = ?, salary = ? WHERE id = ?",
            [title.trim(), country.trim(), salaryValue, jobId]
        );

        return res.status(200).json({
            status: "success",
            message: "Job updated successfully",
            data: {
                id: jobId,
                title: title.trim(),
                country: country.trim(),
                salary: salaryValue
            }
        });
    } catch (error) {
        next(error);
    }
});


/**
 * @swagger
 * /api/jobs/{id}:
 *   delete:
 *     summary: Delete a job
 *     description: Deletes an existing job. Requires an authenticated admin user.
 *     tags:
 *       - Jobs
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Job ID
 *     responses:
 *       200:
 *         description: Job deleted successfully
 *       400:
 *         description: Invalid job ID
 *       401:
 *         description: Authentication token missing or invalid
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Job not found
 *       500:
 *         description: Internal server error
 */



app.delete("/api/jobs/:id", authenticateToken, authorizeAdmin, async (req, res, next) => {    try {
        const validationError = validateJobId(req.params.id);

        if (validationError) {
            return res.status(validationError.status).json(validationError.json);
        }

        const jobId = Number(req.params.id);

        const [existingRows] = await pool.execute(
            "SELECT id FROM jobs WHERE id = ?",
            [jobId]
        );

        if (existingRows.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Job not found"
            });
        }

        await pool.execute(
            "DELETE FROM jobs WHERE id = ?",
            [jobId]
        );

        return res.status(200).json({
            status: "success",
            message: "Job deleted successfully"
        });
    } catch (error) {
        next(error);
    }
});


/**
 * Centralized error-handling middleware.
 */
app.use((err, req, res, next) => {
    // Handle malformed JSON separately.
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            status: "error",
            message: "Invalid JSON request body"
        });
    }

    console.error("=== Error Details ===");
    console.error("Message:", err.message);
    console.error("Stack:", err.stack);
    console.error("Error code:", err.code);
    console.error("Request:", req.method, req.url);
    console.error("====================");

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


if (require.main === module) {
    app.listen(PORT, function() {
        console.log(`GlobalHire server running at http://localhost:${PORT}`);
    });
}

module.exports = app;

