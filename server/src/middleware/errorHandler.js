export const notFound = (req, res, next) => {
  res.status(404).json({ error: "Not Found" });
};

export const errorHandler = (err, req, res, next) => {
  console.error(err);
  res.status(err.status || err.statusCode || 500).json({
    error: err.message || "Internal Server Error",
  });
};
