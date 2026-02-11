function errorHandler(err, req, res, next) {
  console.error("❌", err);

  // zod validation errors (we'll format manually)
  if (err?.name === "ZodError") {
    return res.status(400).json({
      message: "Validation error",
      errors: err.errors?.map(e => ({ path: e.path.join("."), message: e.message }))
    });
  }

  // mongo duplicate key (e.g., email already exists)
  if (err?.code === 11000) {
    return res.status(409).json({ message: "Duplicate value", details: err.keyValue });
  }

  return res.status(500).json({ message: "Server error" });
}

module.exports = errorHandler;
