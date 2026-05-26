const adminOnly = (req, res, next) => {

  try {

    if (req.user.role !== "admin") {

      return res.status(403).json({
        message: "Access Denied. Admin Only"
      });

    }

    next();

  } catch (error) {

    return res.status(500).json({
      message: error.message
    });

  }

};

module.exports = adminOnly;