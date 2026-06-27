const react = require("@vitejs/plugin-react");

module.exports = {
  plugins: [react.default()],
  build: {
    emptyOutDir: false,
  },
};
