const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
  // Check for token in headers or session
  let token = null;
  
  // Try to get from Authorization header
  const authHeader = req.headers['authorization'];
  if (authHeader) {
    token = authHeader.split(' ')[1];
  }
  
  // Fallback to session
  if (!token && req.session && req.session.userId) {
    req.userId = req.session.userId;
    req.organizationId = req.session.organizationId;
    return next();
  }
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  jwt.verify(token, process.env.JWT_SECRET || 'secret', (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.userId = decoded.userId;
    req.organizationId = decoded.organizationId;
    next();
  });
};

module.exports = { authenticateToken };
