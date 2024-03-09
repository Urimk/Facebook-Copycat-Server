const jwt = require('jsonwebtoken');

const secret = "$FNkXZcSfd%gqzEPET2q8H$MDCqJ@#!w$95fB3";

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {

    try {
      const token = authHeader.substring(7);
      const decoded = jwt.verify(token, secret);
      req.userId = decoded.userId;
      next();
    } catch (error) {
      console.log("VERIFYING TOKEN: ", token);
      return res.status(401).json({ error: 'Unauthorized: Invalid token' });
    }
  }

  else {
    return res.status(401).json({ error: 'Unauthorized: Missing token' });
  }
}

module.exports = {
  verifyToken, secret
};
