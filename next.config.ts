const path = require("path");

module.exports = {
  sassOptions: {
    includePaths: [path.join(__dirname, "app/_styles")],
    additionalData: `@import "_variables.scss";`, // no absolute path, just the filename
  },
};
