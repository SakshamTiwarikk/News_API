export const errorHandler = (err, req, res, _) => {
  console.error(err);

  const status = err.statusCode || 500;

  res.status(status).json({
    success: false,
    error: {
      code: status,
      message: err.message || "Internal server error"
    }
  });
};
