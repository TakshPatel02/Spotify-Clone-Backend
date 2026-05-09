import jwt from 'jsonwebtoken';

const isAuthenticated = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: "No token provided",
            });
        }

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

        if (!decoded) {
            return res.status(401).json({
                success: false,
                message: "Invalid token",
            });
        }

        req.user = decoded.user;

        next();

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            success: false,
            message: "An error occurred while verifying token",
        });
    }
}

export default isAuthenticated;