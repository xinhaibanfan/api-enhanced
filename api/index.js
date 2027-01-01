const server = require('../server');

let appPromise = null;

module.exports = async (req, res) => {
  if (!appPromise) {
    appPromise = server.serveNcmApi({ checkVersion: false });
  }
  const app = await appPromise;
  return app(req, res);
};
