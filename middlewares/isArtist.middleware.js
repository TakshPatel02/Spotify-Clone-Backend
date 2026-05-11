const isArtist = (req, res, next) => {
    try {
        if (req.user.role !== "artist") {
            return res.status(403).json({
                success: false,
                message: "Forbidden: Access is denied",
            });
        }

        next();

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        })
    }
}

export default isArtist;