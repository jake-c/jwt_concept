const jwt = require("jsonwebtoken");

function requireAdmin(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Authorization token required"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decodedToken = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        if (decodedToken.role !== "admin") {
            return res.status(403).json({
                message: "Admin access required"
            });
        }

        req.user = decodedToken;
        next();
    } catch (error) {
        return res.status(403).json({
            message: "Invalid or expired token"
        });
    }
}

module.exports = {
    requireAdmin
};