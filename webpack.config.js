const path = require('path');

module.exports = {
  entry: './src/js/module/mixitup.js',
  output: {
    filename: 'main.js',
    path: path.resolve(__dirname, 'public/js'),
  },

  mode: 'none',
};

