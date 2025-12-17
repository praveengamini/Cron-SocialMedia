export default (err, req, res, next) => {
  res.status(500).json({
    error: err.response?.data || err.message
  });
};
