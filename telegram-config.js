const { proxyAviator } = require("../lib/proxy");

module.exports = function handler(req, res) {
  return proxyAviator(req, res, "/api/aviator/helper/config", "GET", false);
};
