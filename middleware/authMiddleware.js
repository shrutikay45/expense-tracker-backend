const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {

  try {

    console.log('Middleware hit');

    const authHeader = req.headers.authorization;

    console.log('Auth Header:', authHeader);

    if (!authHeader) {
      return res.status(401).json({
        message: 'No token provided',
      });
    }

    const token = authHeader.split(' ')[1];

    console.log('Token:', token);

    const decoded = jwt.verify(token, 'secretkey');

    console.log('Decoded:', decoded);

    req.user = decoded;

    next();

  } catch (error) {

    console.log('JWT ERROR:', error);

    return res.status(401).json({
      message: 'Invalid token',
    });

  }

};

module.exports = authMiddleware;