export const notFound = (req, res, _) => {
  res.status(404).json({
    success: false,
    error: {
      code: 404,
      message: "Route not found"
    }
  });
};
