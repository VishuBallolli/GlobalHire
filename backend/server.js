require("dotenv").config({ path: __dirname + "/.env" });
const express = require("express");
const pool = require("./db");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json({ strict: false }));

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



app.get("/api/jobs", async function(req, res, next) {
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

        let sql = "SELECT id, title, country, salary FROM jobs WHERE 1=1";
        let params = [];

        // Filter by country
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

        // Filter by job title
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

        // Filter by minimum salary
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

        // Filter by maximum salary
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

        // Add sorting
        sql += ` ORDER BY ${sortColumn} ${sortOrder.toUpperCase()}`;

        // Add pagination
        if (page !== undefined || limit !== undefined) {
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

            const offset = (currentPage - 1) * pageLimit;

            sql += " LIMIT ? OFFSET ?";
            params.push(pageLimit, offset);
        }

        const [rows] = await pool.query(sql, params);

        res.json(rows);
    } catch (error) {
        next(error);
    }
});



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



app.get("/api/health", function(req, res) {
    res.json({
        status: "success",
        message: "GlobalHire API is running"
    });
});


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
    console.error("Underlying errors:", err.errors);
    console.error("Request:", req.method, req.url);
    console.error("====================");

    if (res.headersSent) {
        return next(err);
    }

    return res.status(500).json({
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

