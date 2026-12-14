const errorHandler = (err, req, res, _next) => {
  console.error(err.stack || err);

  const status = err.statusCode || 500;

  res.status(status).json({
    success: false,
    message: status === 500 ? 'Unable to process your request.' : err.message,
  });
};

export default errorHandler;
