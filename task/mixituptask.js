const { src, dest } = require("gulp");
const webpack = require('webpack');
const webpackStream = require('webpack-stream');

const mixitupTask = () => {
  return src('src/js/module/mixitup.js')
    .pipe(webpackStream(require('../webpack.config.js'), webpack))
    .pipe(dest('public/js'));
}

module.exports = mixitupTask;
