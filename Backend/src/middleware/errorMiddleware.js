const errorMiddleware = (err, req, res, next) => {
  console.error(err.stack);

  if (err.message?.startsWith('CORS blocked origin:')) {
    return res.status(403).json({
      message: err.message,
    });
  }

  res.status(500).json({
    message: err.message || 'Server Error',
  });
};

export default errorMiddleware;
