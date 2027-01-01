const server = require('../server');

module.exports = async (req, res) => {
  const app = await server.serveNcmApi({ checkVersion: false });
  return app(req, res);
};
