function asyncRouteHandler(fn) {
  return async (req, res) => {
    try {
      const result = await fn(req, res);
      res.json({ success: true, data: result });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, error: error.message || 'Internal server error.' });
    }
  };
}

module.exports = { asyncRouteHandler };
