"use strict";(self.webpackChunkanima=self.webpackChunkanima||[]).push([[3881],{2340:(function(d,a,e){e.r(a);const n=[{value:"webpack-bundle-analyzer",paraId:0,tocIndex:0},{value:"\u662F\u5206\u6790",paraId:0,tocIndex:0},{value:"webpack",paraId:0,tocIndex:0},{value:"\u6253\u5305\u540E\u6587\u4EF6\u7684\u63D2\u4EF6\uFF0C\u4F7F\u7528\u4EA4\u4E92\u5F0F\u53EF\u7F29\u653E\u6811\u5F62\u56FE\u53EF\u89C6\u5316",paraId:0,tocIndex:0},{value:"webpack",paraId:0,tocIndex:0},{value:"\u8F93\u51FA\u6587\u4EF6\u7684\u5927\u5C0F\u3002\u901A\u8FC7\u8BE5\u63D2\u4EF6\u53EF\u4EE5\u5BF9\u6253\u5305\u540E\u7684\u6587\u4EF6\u8FDB\u884C\u89C2\u5BDF\u548C\u5206\u6790\uFF0C\u53EF\u4EE5\u65B9\u4FBF\u6211\u4EEC\u5BF9\u4E0D\u5B8C\u7F8E\u7684\u5730\u65B9\u9488\u5BF9\u6027\u7684\u4F18\u5316\u3002",paraId:0,tocIndex:0},{value:`yarn add webpack-bundle-analyzer -D
`,paraId:1,tocIndex:0},{value:"\u4FEE\u6539 ",paraId:2,tocIndex:0},{value:"webpack.analy.js",paraId:2,tocIndex:0},{value:"\u3002",paraId:2,tocIndex:0},{value:`const commonConfig = require('./webpack.common'); // \u5F15\u5165\u6253\u5305\u914D\u7F6E
const SpeedMeasurePlugin = require('speed-measure-webpack-plugin'); // \u5F15\u5165webpack\u6253\u5305\u901F\u5EA6\u5206\u6790\u63D2\u4EF6
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer'); // \u5F15\u5165\u5206\u6790\u6253\u5305\u7ED3\u679C\u63D2\u4EF6
const { merge } = require('webpack-merge'); // \u5F15\u5165\u5408\u5E76webpack\u914D\u7F6E\u65B9\u6CD5

const smp = new SpeedMeasurePlugin(); // \u5B9E\u4F8B\u5316\u5206\u6790\u63D2\u4EF6

// \u4F7F\u7528smp.wrap\u65B9\u6CD5\uFF0C\u628A\u751F\u4EA7\u73AF\u5883\u914D\u7F6E\u4F20\u8FDB\u53BB\uFF0C\u7531\u4E8E\u540E\u9762\u53EF\u80FD\u4F1A\u52A0\u5206\u6790\u914D\u7F6E\uFF0C\u6240\u4EE5\u5148\u7559\u51FA\u5408\u5E76\u7A7A\u4F4D
module.exports = smp.wrap(
  merge(commonConfig, {
    plugins: [
      new BundleAnalyzerPlugin(), // \u914D\u7F6E\u5206\u6790\u6253\u5305\u7ED3\u679C\u63D2\u4EF6
    ],
  }),
);
`,paraId:3,tocIndex:0},{value:"\u914D\u7F6E\u597D\u540E\uFF0C\u6267\u884C ",paraId:4,tocIndex:0},{value:"yarn run build:analy",paraId:4,tocIndex:0},{value:"\u547D\u4EE4\uFF0C\u6253\u5305\u5B8C\u6210\u540E\u6D4F\u89C8\u5668\u4F1A\u81EA\u52A8\u6253\u5F00\u7A97\u53E3\uFF0C\u53EF\u4EE5\u770B\u5230\u6253\u5305\u6587\u4EF6\u7684\u5206\u6790\u7ED3\u679C\u9875\u9762\uFF0C\u53EF\u4EE5\u770B\u5230\u5404\u4E2A\u6587\u4EF6\u6240\u5360\u7684\u8D44\u6E90\u5927\u5C0F\u3002",paraId:4,tocIndex:0},{value:"\u5728\u751F\u4EA7\u73AF\u5883\u6211\u4EEC\u5E0C\u671B\u628A",paraId:5,tocIndex:1},{value:"css",paraId:5,tocIndex:1},{value:"\u5355\u72EC\u62BD\u79BB\u51FA\u6765\uFF0C\u65B9\u4FBF\u914D\u7F6E\u7F13\u5B58\u7B56\u7565\u3002\u800C\u63D2\u4EF6",paraId:5,tocIndex:1},{value:"mini-css-extract-plugin",paraId:5,tocIndex:1},{value:"\u5C31\u662F\u6765\u5E2E\u6211\u4EEC\u505A\u8FD9\u4EF6\u4E8B\u3002",paraId:5,tocIndex:1},{value:`yarn add mini-css-extract-plugin -D
`,paraId:6,tocIndex:1},{value:"\u4FEE\u6539 ",paraId:7,tocIndex:1},{value:"webpack.common.js",paraId:7,tocIndex:1},{value:"\uFF0C\u6839\u636E\u73AF\u5883\u53D8\u91CF\u8BBE\u7F6E\u5F00\u53D1\u73AF\u5883\u4F7F\u7528",paraId:7,tocIndex:1},{value:"style-loader",paraId:7,tocIndex:1},{value:"\u8FD8\u662F\u6253\u5305\u6A21\u5F0F\u62BD\u79BB",paraId:7,tocIndex:1},{value:"css",paraId:7,tocIndex:1},{value:"\u3002",paraId:7,tocIndex:1},{value:`// webpack.common.js
const MiniCssExtractPlugin = require('mini-css-extract-plugin')

const isProd = process.env.NODE_ENV === 'production';
const commonConfig = {
  // ...
  module: {
    rules: [
      // ...
      {
        test: /.css$/, //\u5339\u914D css\u6587\u4EF6
        use: [
          // 4.\u5F00\u53D1\u73AF\u5883\u5C06\u89E3\u6790\u540E\u7684css \u63D2\u5165\u5230\u5934\u90E8style\u6807\u7B7E\u4E2D(\u505A\u4E86\u6837\u5F0F\u7684\u70ED\u66FF\u6362\u529F\u80FD),\u751F\u4EA7\u73AF\u5883\u62BD\u79BBcss\u4E3A\u5355\u72EC\u6587\u4EF6
          !isProd ? 'style-loader' : MiniCssExtractPlugin.loader,
          // 3.\u89E3\u6790css \u4E3A\u6D4F\u89C8\u5668\u53EF\u4EE5\u8BC6\u522B\u7684\u3002 \u5F00\u542FcssModule\uFF0C @import \u7684css\u6587\u4EF6\u4E5F\u901A\u8FC7\u540E\u97622\u4E2Aloader\u7684\u5904\u7406
          { loader: 'css-loader', options: { modules: true, importLoaders: 2 } },
          // 2. \u7ED9css \u6DFB\u52A0\u517C\u5BB9\u6D4F\u89C8\u5668\u7684\u524D\u7F00
          'postcss-loader'
        ]
      },
      {
        test: /.less$/, //\u5339\u914D css\u548Cless \u6587\u4EF6
        use: [
          // 4.\u5F00\u53D1\u73AF\u5883\u5C06\u89E3\u6790\u540E\u7684css \u63D2\u5165\u5230\u5934\u90E8style\u6807\u7B7E\u4E2D(\u505A\u4E86\u6837\u5F0F\u7684\u70ED\u66FF\u6362\u529F\u80FD),\u751F\u4EA7\u73AF\u5883\u62BD\u79BBcss\u4E3A\u5355\u72EC\u6587\u4EF6
          !isProd ? 'style-loader' : MiniCssExtractPlugin.loader,
          // 3.\u89E3\u6790css \u4E3A\u6D4F\u89C8\u5668\u53EF\u4EE5\u8BC6\u522B\u7684\u3002 \u5F00\u542FcssModule, @import \u7684css\u6587\u4EF6\u4E5F\u901A\u8FC7\u540E\u97622\u4E2Aloader\u7684\u5904\u7406
          { loader: 'css-loader', options: { modules: true, importLoaders: 2 } },
          // 2. \u7ED9css \u6DFB\u52A0\u517C\u5BB9\u6D4F\u89C8\u5668\u7684\u524D\u7F00
          'postcss-loader',
          // 1.\u5C06less \u89E3\u6790\u4E3Acss
          'less-loader'
        ]
      },
    ]
  }
}
`,paraId:8,tocIndex:1},{value:"\u5728\u6253\u5305\u7684\u65F6\u5019\u52A0\u5165",paraId:9,tocIndex:1},{value:"mini-css-extract-plugin",paraId:9,tocIndex:1},{value:" \u63D2\u4EF6\u914D\u7F6E\u3002",paraId:9,tocIndex:1},{value:`const path = require('path')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')

const generatorPlugin = configs => {
    const plugins = [ // ... ];
    if (isProd) {
    plugins.push(
       new MiniCssExtractPlugin({
        filename: 'static/css/[name].css' // \u62BD\u79BBcss\u7684\u8F93\u51FA\u76EE\u5F55\u548C\u540D\u79F0
      }),
    );
  }
  return plugins;
}
`,paraId:10,tocIndex:1},{value:"\u914D\u7F6E\u5B8C\u6210\u540E\uFF0C\u5728\u5F00\u53D1\u6A21\u5F0F",paraId:11,tocIndex:1},{value:"css",paraId:11,tocIndex:1},{value:"\u4F1A\u5D4C\u5165\u5230",paraId:11,tocIndex:1},{value:"style",paraId:11,tocIndex:1},{value:"\u6807\u7B7E\u91CC\u9762\uFF0C\u65B9\u4FBF\u6837\u5F0F\u70ED\u66FF\u6362\uFF0C\u6253\u5305\u65F6\u4F1A\u628A",paraId:11,tocIndex:1},{value:"css",paraId:11,tocIndex:1},{value:"\u62BD\u79BB\u6210\u5355\u72EC\u7684",paraId:11,tocIndex:1},{value:"css",paraId:11,tocIndex:1},{value:"\u6587\u4EF6\u3002",paraId:11,tocIndex:1},{value:"\u901A\u8FC7",paraId:12,tocIndex:2},{value:"css-minimizer-webpack-plugin",paraId:12,tocIndex:2},{value:"\u6765\u538B\u7F29",paraId:12,tocIndex:2},{value:"css",paraId:12,tocIndex:2},{value:`\u3002
\u4FEE\u6539 `,paraId:12,tocIndex:2},{value:"webpack.prod.js",paraId:12,tocIndex:2},{value:" \u6587\u4EF6\uFF0C\u9700\u8981\u5728\u4F18\u5316\u9879",paraId:12,tocIndex:2},{value:"optimization.minimizer",paraId:12,tocIndex:2},{value:"\u5C5E\u6027\u4E2D\u914D\u7F6E\u3002",paraId:12,tocIndex:2},{value:`// webpack.prod.js
// ...
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const prodConfig = {
  // ...
  optimization: {
    minimizer: [
      new CssMinimizerPlugin(), // \u538B\u7F29css
    ],
  },
};
`,paraId:13,tocIndex:2},{value:"\u518D\u6B21\u6267\u884C\u6253\u5305\u5C31\u53EF\u4EE5\u770B\u5230",paraId:14,tocIndex:2},{value:"css",paraId:14,tocIndex:2},{value:"\u5DF2\u7ECF\u88AB\u538B\u7F29\u4E86\u3002",paraId:14,tocIndex:2},{value:"\u8BBE\u7F6E",paraId:15,tocIndex:3},{value:"mode",paraId:15,tocIndex:3},{value:"\u4E3A",paraId:15,tocIndex:3},{value:"production",paraId:15,tocIndex:3},{value:"\u65F6\uFF0C",paraId:15,tocIndex:3},{value:"webpack",paraId:15,tocIndex:3},{value:"\u4F1A\u4F7F\u7528\u5185\u7F6E\u63D2\u4EF6",paraId:15,tocIndex:3},{value:"terser-webpack-plugin",paraId:15,tocIndex:3},{value:"\u538B\u7F29",paraId:15,tocIndex:3},{value:"js",paraId:15,tocIndex:3},{value:"\u6587\u4EF6\uFF0C\u8BE5\u63D2\u4EF6\u9ED8\u8BA4\u652F\u6301\u591A\u7EBF\u7A0B\u538B\u7F29\uFF0C\u4F46\u662F\u4E0A\u9762\u914D\u7F6E",paraId:15,tocIndex:3},{value:"optimization.minimizer",paraId:15,tocIndex:3},{value:"\u538B\u7F29",paraId:15,tocIndex:3},{value:"css",paraId:15,tocIndex:3},{value:"\u540E\uFF0C",paraId:15,tocIndex:3},{value:"js",paraId:15,tocIndex:3},{value:"\u538B\u7F29\u5C31\u5931\u6548\u4E86\uFF0C\u9700\u8981\u624B\u52A8\u518D\u6DFB\u52A0\u4E00\u4E0B\u3002",paraId:15,tocIndex:3},{value:`yarn add terser-webpack-plugin -D
`,paraId:16,tocIndex:3},{value:"\u4FEE\u6539 ",paraId:17,tocIndex:3},{value:"webpack.prod.js",paraId:17,tocIndex:3},{value:" \u6587\u4EF6\u3002",paraId:17,tocIndex:3},{value:`const TerserPlugin = require('terser-webpack-plugin');
const prodConfig = {
  // ...
  optimization: {
    minimizer: [
      // ...
      new TerserPlugin({
        // \u538B\u7F29js
        parallel: true, // \u5F00\u542F\u591A\u7EBF\u7A0B\u538B\u7F29
        terserOptions: {
          compress: {
            pure_funcs: ['console.log'], // \u5220\u9664console.log
          },
        },
      }),
    ],
  },
};
`,paraId:18,tocIndex:3},{value:"\u914D\u7F6E\u5B8C\u6210\u540E\u518D\u6253\u5305\uFF0C",paraId:19,tocIndex:3},{value:"css",paraId:19,tocIndex:3},{value:"\u548C",paraId:19,tocIndex:3},{value:"js",paraId:19,tocIndex:3},{value:"\u5C31\u90FD\u53EF\u4EE5\u88AB\u538B\u7F29\u4E86\u3002",paraId:19,tocIndex:3},{value:"\u5408\u7406\u914D\u7F6E",paraId:20,tocIndex:4},{value:"hash",paraId:20,tocIndex:4},{value:"\uFF0C\u5229\u7528\u6D4F\u89C8\u5668\u7F13\u5B58\u6765\u63D0\u5347\u524D\u7AEF\u52A0\u8F7D\u9875\u9762\u901F\u5EA6\u548C\u51CF\u5C11\u670D\u52A1\u5668\u538B\u529B\u3002",paraId:20,tocIndex:4},{value:"webpack",paraId:21,tocIndex:4},{value:"\u6253\u5305\u7684",paraId:21,tocIndex:4},{value:"hash",paraId:21,tocIndex:4},{value:"\u5206\u4E09\u79CD\uFF1A",paraId:21,tocIndex:4},{value:"\u3010",paraId:22,tocIndex:4},{value:"hash",paraId:22,tocIndex:4},{value:"\u3011\uFF1A\u8DDF\u6574\u4E2A\u9879\u76EE\u7684\u6784\u5EFA\u76F8\u5173\uFF0C\u53EA\u8981",paraId:22,tocIndex:4},{value:"\u9879\u76EE\u91CC\u6709\u6587\u4EF6\u66F4\u6539",paraId:22,tocIndex:4},{value:"\uFF0C\u6574\u4E2A\u9879\u76EE\u6784\u5EFA\u7684",paraId:22,tocIndex:4},{value:"hash",paraId:22,tocIndex:4},{value:"\u503C\u90FD\u4F1A\u66F4\u6539\uFF0C\u5E76\u4E14\u5168\u90E8\u6587\u4EF6\u90FD\u5171\u7528\u76F8\u540C\u7684",paraId:22,tocIndex:4},{value:"hash",paraId:22,tocIndex:4},{value:"\u503C\u3002",paraId:22,tocIndex:4},{value:"\u3010",paraId:22,tocIndex:4},{value:"chunkhash",paraId:22,tocIndex:4},{value:"\u3011\uFF1A\u4E0D\u540C\u7684\u5165\u53E3\u6587\u4EF6\u8FDB\u884C\u4F9D\u8D56\u6587\u4EF6\u89E3\u6790\u3001\u6784\u5EFA\u5BF9\u5E94\u7684",paraId:22,tocIndex:4},{value:"chunk",paraId:22,tocIndex:4},{value:"\uFF0C\u751F\u6210\u5BF9\u5E94\u7684\u54C8\u5E0C\u503C\uFF0C",paraId:22,tocIndex:4},{value:"\u6587\u4EF6\u672C\u8EAB\u4FEE\u6539\u6216\u8005\u4F9D\u8D56\u6587\u4EF6\u4FEE\u6539",paraId:22,tocIndex:4},{value:"\uFF0C",paraId:22,tocIndex:4},{value:"chunkhash",paraId:22,tocIndex:4},{value:"\u503C\u4F1A\u53D8\u5316\u3002",paraId:22,tocIndex:4},{value:"\u3010",paraId:22,tocIndex:4},{value:"contenthash",paraId:22,tocIndex:4},{value:"\u3011\uFF1A\u6BCF\u4E2A\u6587\u4EF6\u81EA\u5DF1\u5355\u72EC\u7684",paraId:22,tocIndex:4},{value:"hash",paraId:22,tocIndex:4},{value:"\u503C\uFF0C",paraId:22,tocIndex:4},{value:"\u6587\u4EF6\u7684\u6539\u52A8",paraId:22,tocIndex:4},{value:"\u53EA\u4F1A\u5F71\u54CD\u81EA\u8EAB\u7684",paraId:22,tocIndex:4},{value:"hash",paraId:22,tocIndex:4},{value:"\u503C\u3002",paraId:22,tocIndex:4},{value:"hash",paraId:23,tocIndex:4},{value:"\u662F\u5728\u8F93\u51FA\u6587\u4EF6\u65F6\u914D\u7F6E\u7684\uFF0C\u683C\u5F0F\u662F",paraId:23,tocIndex:4},{value:'filename: "[name].[xx:8][ext]"',paraId:23,tocIndex:4},{value:"\uFF0C",paraId:23,tocIndex:4},{value:"[xx]",paraId:23,tocIndex:4},{value:" \u683C\u5F0F\u662F",paraId:23,tocIndex:4},{value:"webpack",paraId:23,tocIndex:4},{value:"\u63D0\u4F9B\u7684\u5360\u4F4D\u7B26\uFF0C ",paraId:23,tocIndex:4},{value:":8",paraId:23,tocIndex:4},{value:" \u662F\u751F\u6210",paraId:23,tocIndex:4},{value:"hash",paraId:23,tocIndex:4},{value:"\u7684\u957F\u5EA6\u3002",paraId:23,tocIndex:4},{value:"ext",paraId:24,tocIndex:4},{value:": \u6587\u4EF6\u540E\u7F00\u540D",paraId:24,tocIndex:4},{value:"name",paraId:24,tocIndex:4},{value:": \u6587\u4EF6\u540D",paraId:24,tocIndex:4},{value:"path",paraId:24,tocIndex:4},{value:": \u6587\u4EF6\u76F8\u5BF9\u8DEF\u5F84",paraId:24,tocIndex:4},{value:"folder",paraId:24,tocIndex:4},{value:": \u6587\u4EF6\u6240\u5728\u6587\u4EF6\u5939",paraId:24,tocIndex:4},{value:"hash",paraId:24,tocIndex:4},{value:": \u6BCF\u6B21\u6784\u5EFA\u751F\u6210\u7684\u552F\u4E00 ",paraId:24,tocIndex:4},{value:"hash",paraId:24,tocIndex:4},{value:" \u503C",paraId:24,tocIndex:4},{value:"chunkhash",paraId:24,tocIndex:4},{value:": \u6839\u636E ",paraId:24,tocIndex:4},{value:"chunk",paraId:24,tocIndex:4},{value:" \u751F\u6210 ",paraId:24,tocIndex:4},{value:"hash",paraId:24,tocIndex:4},{value:"\u503C",paraId:24,tocIndex:4},{value:"contenthash",paraId:24,tocIndex:4},{value:": \u6839\u636E\u6587\u4EF6\u5185\u5BB9\u751F\u6210 ",paraId:24,tocIndex:4},{value:"hash",paraId:24,tocIndex:4},{value:" \u503C",paraId:24,tocIndex:4},{value:"\u6211\u4EEC\u5728\u751F\u4EA7\u73AF\u5883\u91CC\u4F1A\u628A",paraId:25,tocIndex:4},{value:"js",paraId:25,tocIndex:4},{value:"\u4E2D\u4E00\u4E9B\u516C\u5171\u5E93\u548C\u7A0B\u5E8F\u5165\u53E3\u6587\u4EF6\u533A\u5206\u5F00\uFF0C\u5355\u72EC\u6253\u5305\u6784\u5EFA\uFF0C\u91C7\u7528",paraId:25,tocIndex:4},{value:"chunkhash",paraId:25,tocIndex:4},{value:"\u7684\u65B9\u5F0F\u751F\u6210\u54C8\u5E0C\u503C\uFF0C\u53EA\u8981\u6211\u4EEC\u4E0D\u6539\u52A8\u516C\u5171\u5E93\u7684\u4EE3\u7801\uFF0C\u5C31\u53EF\u4EE5\u4FDD\u8BC1\u5176\u54C8\u5E0C\u503C\u4E0D\u53D8\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u4F7F\u7528\u6D4F\u89C8\u5668\u7F13\u5B58\uFF0C\u6240\u4EE5",paraId:25,tocIndex:4},{value:"js",paraId:25,tocIndex:4},{value:"\u9002\u5408\u4F7F\u7528",paraId:25,tocIndex:4},{value:"chunkhash",paraId:25,tocIndex:4},{value:"\u3002",paraId:25,tocIndex:4},{value:"css",paraId:26,tocIndex:4},{value:"\u548C\u56FE\u7247\u8D44\u6E90\uFF0C\u5A92\u4F53\u8D44\u6E90\u4E00\u822C\u90FD\u662F\u5355\u72EC\u5B58\u5728\u7684\uFF0C\u53EF\u4EE5\u91C7\u7528",paraId:26,tocIndex:4},{value:"contenthash",paraId:26,tocIndex:4},{value:"\uFF0C\u53EA\u6709\u6587\u4EF6\u672C\u8EAB\u53D8\u5316\u540E\u4F1A\u751F\u6210\u65B0",paraId:26,tocIndex:4},{value:"contenthash",paraId:26,tocIndex:4},{value:"\u503C\u3002",paraId:26,tocIndex:4},{value:"\u4FEE\u6539 ",paraId:27,tocIndex:4},{value:"webpack.common.js",paraId:27,tocIndex:4},{value:"\uFF0C\u628A",paraId:27,tocIndex:4},{value:"js",paraId:27,tocIndex:4},{value:"\u8F93\u51FA\u7684\u6587\u4EF6\u540D\u79F0\u683C\u5F0F\u52A0\u4E0A",paraId:27,tocIndex:4},{value:"chunkhash",paraId:27,tocIndex:4},{value:"\uFF0C\u628A",paraId:27,tocIndex:4},{value:"css",paraId:27,tocIndex:4},{value:"\u548C\u56FE\u7247\u8D44\u6E90\uFF0C\u5A92\u4F53\u8D44\u6E90\u8F93\u51FA\u683C\u5F0F\u52A0\u4E0A",paraId:27,tocIndex:4},{value:"contenthash",paraId:27,tocIndex:4},{value:"\u3002",paraId:27,tocIndex:4},{value:`// webpack.common.js
// ...
const generatorPlugin = configs => {
  const plugins = [...];
  if(isProd) {
    plugins.push({
      // \u62BD\u79BBcss\u63D2\u4EF6
      new MiniCssExtractPlugin({
        filename: 'static/css/[name].[contenthash:8].css' // \u62BD\u79BBcss\u7684\u8F93\u51FA\u76EE\u5F55\u548C\u540D\u79F0
      }),
    })
  }
}
const commonConfig = {
  // \u6253\u5305\u6587\u4EF6\u51FA\u53E3
  output: {
    filename: 'static/js/[name].[chunkhash:8].js', // // \u52A0\u4E0A[chunkhash:8]
    // ...
  },
  module: {
    rules: [
      {
        test:/.(png|jpg|jpeg|gif|svg)$/, // \u5339\u914D\u56FE\u7247\u6587\u4EF6
        // ...
        generator:{
          filename:'static/images/[name].[contenthash:8][ext]' // \u52A0\u4E0A[contenthash:8]
        },
      },
      {
        test:/.(woff2?|eot|ttf|otf)$/, // \u5339\u914D\u5B57\u4F53\u6587\u4EF6
        // ...
        generator:{
          filename:'static/fonts/[name].[contenthash:8][ext]', // \u52A0\u4E0A[contenthash:8]
        },
      },
      {
        test:/.(mp4|webm|ogg|mp3|wav|flac|aac)$/, // \u5339\u914D\u5A92\u4F53\u6587\u4EF6
        // ...
        generator:{
          filename:'static/media/[name].[contenthash:8][ext]', // \u52A0\u4E0A[contenthash:8]
        },
      },
    ]
  },
  // ...
}
`,paraId:28,tocIndex:4},{value:"\u518D\u6B21\u6253\u5305\u5C31\u53EF\u4EE5\u770B\u5230\u6587\u4EF6\u540E\u9762\u7684",paraId:29,tocIndex:4},{value:"hash",paraId:29,tocIndex:4},{value:"\u4E86\u3002",paraId:29,tocIndex:4},{value:"\u4EE3\u7801\u5206\u5272\u901A\u8FC7",paraId:30,tocIndex:5},{value:"splitChunks",paraId:30,tocIndex:5},{value:"\u914D\u7F6E\uFF08\u6709\u9ED8\u8BA4\u914D\u7F6E\uFF09\uFF0C(\u6309\u9700\u52A0\u8F7D\u6216\u662F\u5E76\u884C\u52A0\u8F7D)",paraId:30,tocIndex:5},{value:"\u3010\u7B2C\u4E00\u79CD\u3011\uFF1A\uFF08\u9632\u6B62\u91CD\u590D\uFF0C\u4F7F\u7528",paraId:31,tocIndex:5},{value:"splitChunksPlugin",paraId:31,tocIndex:5},{value:"\u53BB\u91CD\u548C\u5206\u79BB",paraId:31,tocIndex:5},{value:"chunk",paraId:31,tocIndex:5},{value:"\uFF09",paraId:31,tocIndex:5},{value:"\u540C\u6B65\u4EE3\u7801\u5206\u5272",paraId:31,tocIndex:5},{value:"\uFF0C\u914D\u7F6E\u4EE5\u4E0B\u914D\u7F6E\uFF0C\u4F1A\u5206\u6790\u5C06\u4EE3\u7801\u4E2D\u8BE5\u63D0\u51FA\u7684\u5185\u5BB9\u63D0\u51FA\u5230\u4E00\u4E2A\u6587\u4EF6\u5355\u72EC\u5B58\u653E\u3002",paraId:31,tocIndex:5},{value:"\u3010\u7B2C\u4E8C\u79CD\u3011: \uFF08\u52A8\u6001\u5BFC\u5165\uFF09",paraId:31,tocIndex:5},{value:"\u5F02\u6B65\u4EE3\u7801\u5206\u5272",paraId:31,tocIndex:5},{value:"\uFF0C\u4F7F\u7528",paraId:31,tocIndex:5},{value:"splitChunks",paraId:31,tocIndex:5},{value:"\u9ED8\u8BA4\u914D\u7F6E\uFF0C\u5982\u901A\u8FC7",paraId:31,tocIndex:5},{value:"import().then()",paraId:31,tocIndex:5},{value:"; \u5F02\u6B65\u52A0\u8F7D\u7684\u5E93\u4E5F\u4F1A\u653E\u5165\u5230\u5355\u72EC\u4E00\u4E2A\u6587\u4EF6\u4E2D\u3002",paraId:31,tocIndex:5},{value:"\u3010\u7B2C\u4E09\u79CD\u3011\uFF1A\uFF08\u5165\u53E3\u8D77\u70B9\uFF09",paraId:31,tocIndex:5},{value:"\u4F7F\u7528",paraId:31,tocIndex:5},{value:"entry",paraId:31,tocIndex:5},{value:"\u914D\u7F6E",paraId:31,tocIndex:5},{value:"\u624B\u52A8\u5730\u5206\u79BB\u4EE3\u7801",paraId:31,tocIndex:5},{value:"\u3002",paraId:31,tocIndex:5},{value:"\u5728\u5B9E\u9645\u9879\u76EE\u4E2D\uFF0C\u4EE3\u7801\u5206\u5272\u53EF\u4EE5\u53C2\u8003\u5982\u4E0B\u5206\u79BB\u539F\u5219\uFF1A",paraId:32,tocIndex:5},{value:"\u4E1A\u52A1\u4EE3\u7801\u548C\u7B2C\u4E09\u65B9\u4F9D\u8D56\u5206\u79BB\u3002",paraId:33,tocIndex:5},{value:"\u4E1A\u52A1\u4EE3\u7801\uFF0C\u4E1A\u52A1\u516C\u5171\u4EE3\u7801\u548C\u7B2C\u4E09\u65B9\u4F9D\u8D56\u5206\u79BB\u3002",paraId:33,tocIndex:5},{value:"\u9996\u6B21\u52A0\u8F7D\u548C\u8BBF\u95EE\u540E\u52A0\u8F7D\u7684\u4EE3\u7801\u5206\u79BB\u3002",paraId:33,tocIndex:5},{value:"\u56E0\u4E3A\u7B2C\u4E09\u65B9\u5305\u6539\u53D8\u7684\u51E0\u7387\u6BD4\u8F83\u5C0F\uFF0C\u6240\u4EE5\u53EF\u4EE5\u5355\u72EC\u628A",paraId:34,tocIndex:5},{value:"node_modules",paraId:34,tocIndex:5},{value:"\u4E2D\u7684\u4EE3\u7801\u5355\u72EC\u6253\u5305\uFF0C\u6709\u6548\u5229\u7528\u6D4F\u89C8\u5668\u7F13\u5B58\u3002\u4E5F\u53EF\u4EE5\u628A\u516C\u5171\u6A21\u5757\u63D0\u53D6\u51FA\u6765\uFF0C\u907F\u514D\u91CD\u590D\u6253\u5305\u52A0\u5927\u4EE3\u7801\u4F53\u79EF\u3002",paraId:34,tocIndex:5},{value:`// webpack.prod.js
const prodConfig = {
  optimization: {
    splitChunks: {
      /**
       * chunks
       * all: \u652F\u6301\u540C\u6B65\u548C\u5F02\u6B65\u7684\u4EE3\u7801\u5206\u5272\u3002async\uFF1A\u53EA\u652F\u6301\u5F02\u6B65\u4EE3\u7801\u5206\u5272\u3002 initial: \u53EA\u652F\u6301\u540C\u6B65\u4EE3\u7801\u5206\u5272\uFF0C\u540C\u6B65\u4EE3\u7801\u5206\u5272\u8FD8\u8981\u8BBE\u7F6EcacheGroups.vendors\uFF0C\u5C06\u6253\u5305\u6587\u4EF6\u653E\u5165vendors\u7EC4\u91CC\u9762
       * \u53EF\u4EE5\u53EA\u8BBE\u7F6E\u8BE5\u9879\uFF0C\u5176\u4ED6\u7528\u9ED8\u8BA4\u8BBE\u7F6E
       */
      chunks: 'all', // \u9ED8\u8BA4async
      minSize: 30000, // \u5F53\u6587\u4EF6\uFF0C\u5E93\u6216\u662F\u6A21\u5757\u5927\u5C0F\u5927\u4E8E30000kb \u624D\u505A\u4EE3\u7801\u5206\u5272
      maxSize: 1000000, // \u5BF9\u5927\u7684\u6587\u4EF6\u8FDB\u884C\u518D\u4E00\u6B21\u5206\u5272\uFF08\u4E00\u822C\u4E0D\u914D\u7F6E\uFF09
      /**
       * \u4EE5lodash.js \u4E3A\u4F8B
       * webpack\u6253\u5305\u540E\u5728\u751F\u6210\u5F88\u591Achunk\u6587\u4EF6\uFF08js\u6587\u4EF6\uFF09\uFF0C\u5982\u679C\u6709n\u4E2A\u4EE5\u4E0A\u7684\u6587\u4EF6\u9700\u8981\u4F9D\u8D56lodash.js\uFF0C\u90A3\u4E48lodash\u5C31\u9700\u8981\u4EE3\u7801\u5206\u5272\uFF0C\u751F\u6210\u5355\u72EC\u6587\u4EF6\uFF0C
       * \u5982\u679C\u8FD9\u4E48\u591Achunk\u6587\u4EF6\u91CC\u9762\u53EA\u6709\u4E00\u4E2A\u9700\u8981\u4F9D\u8D56lodash.js\uFF0C \u5219\u8BE5\u6587\u4EF6\u4E0D\u505A\u4EE3\u7801\u5206\u5272
       */
      minChunks: 1, // \u5305\u88AB\u5F15\u7528\u51E0\u6B21\u4EE5\u4E0A\u624D\u4F1A\u88AB\u5206\u5272
      maxAsyncRequests: 5, // \u540C\u65F6\u52A0\u8F7D\u7684\u6A21\u5757\u6570\u662F5\u4E2A\uFF0C \u5728\u6253\u5305\u524D5\u4E2A\u5E93\u7684\u65F6\u5019\u4F1A\u751F\u62105\u4E2A\u6587\u4EF6\uFF0C\u5982\u679C\u662F\u64CD\u8FC75\u4E2A\uFF0C\u5219\u4E0D\u4F1A\u5728\u505A\u4EE3\u7801\u5206\u5272
      maxInitialRequests: 3, // \u6574\u4E2A\u7F51\u7AD9\u9996\u9875\u542F\u52A8\uFF0C\u5165\u53E3\u6587\u4EF6\u52A0\u8F7D\u65F6\u5F15\u5165\u7684\u5E93\u6700\u591A\u5206\u5272\u51FA3\u4E2A\u6587\u4EF6\uFF0C\u5982\u679C\u8D85\u8FC73\u4E2A\u5C31\u4E0D\u4F1A\u505A\u4EE3\u7801\u5206\u5272
      automaticNameDelimiter: '~', // \u5206\u5272\u6587\u4EF6\u751F\u6210\u65F6\uFF0C\u6587\u4EF6\u540D\u4E2D\u7EC4\u548C\u5165\u53E3\u6587\u4EF6\u7684\u8FDE\u63A5\u7B26
      // name: true, // \u6253\u5305\u751F\u6210\u7684\u6587\u4EF6\u540D\u7528cacheGroups\u7684\u8BBE\u7F6E
      // \u540C\u6B65\u4EE3\u7801\u5206\u5272\u8981\u8D70cacheGroups\uFF08\u7F13\u5B58\u7EC4\uFF09\u5C06\u6240\u6709\u7B26\u5408\u4E0D\u540C\u7F13\u5B58\u7EC4\u7684\u6587\u4EF6\u6253\u5305\u5230\u4E0D\u540C\u7684\u6587\u4EF6\u91CC
      cacheGroups: {
        /**
         * \u540C\u6B65\u4EE3\u7801\u5206\u5272\uFF0C\u5982\u679C\u53D1\u73B0\u8BE5\u6587\u4EF6\u662F\u4ECEnode_modules\u91CC\u9762\u5F15\u5165\u7684\uFF0C\u5219\u4F1A\u628A\u8BE5\u6587\u4EF6\u6253\u5305\u5355\u72EC\u653E\u5165vendors.js\u6587\u4EF6\u91CC\uFF08\u96C6\u5408\uFF09
         * \u8BBE\u7F6E\u4E3Afalse\uFF0C \u5219\u53EF\u4EE5\u5220\u9664\u6253\u5305\u6587\u4EF6\u540D\u5B57\u524D\u9762\u7684vendors
         * \u5982\u679C\u4E00\u4E2A\u6587\u4EF6\u7B26\u5408\u6240\u6709\u7EC4\u7684\u8BDD\uFF0C\u5219\u8BE5\u6587\u4EF6\u6253\u5305\u5230priority\u503C\u5927\u7684\u7EC4\u91CC\u9762
         */
        vendors: {
          test: /[\\\\/]node_modules[\\\\/]/,
          priority: -10,
          name: 'vendors', // \u8BBE\u7F6E\u6253\u5305\u6587\u4EF6\u540D
        },
        /**
         * \u540C\u6B65\u4EE3\u7801\u5206\u5272\u4E0D\u5728node_modules \u5F15\u5165\u7684\u6587\u4EF6\u7684\u9ED8\u8BA4\u5206\u5272\u6587\u4EF6\u914D\u7F6E
         * default~main.js \u8868\u793A\u8BE5\u6587\u4EF6\u5C5E\u4E8Edefault\u8FD9\u7EC4\uFF0C\u5165\u53E3\u6587\u4EF6\u662Fmain.js
         */
        default: {
          minChunks: 2, // \u4F7F\u7528\u4E24\u6B21\u5C31\u63D0\u53D6\u51FA\u6765
          priority: -20,
          chunks: 'initial', //  // \u53EA\u63D0\u53D6\u521D\u59CB\u5316\u5C31\u80FD\u83B7\u53D6\u5230\u7684\u6A21\u5757\uFF0C\u4E0D\u7BA1\u5F02\u6B65\u7684
          // \u5982\u679C\u4E00\u4E2A\u6A21\u5757\u5DF2\u7ECF\u6253\u5305\u8FC7\u4E86\uFF0C\u5F53\u8BE5\u6A21\u5757\u88AB\u5176\u4ED6\u6A21\u5757\u5F15\u7528\uFF0C\u5176\u4ED6\u6A21\u5757\u6253\u5305\u65F6\u5C31\u4F1A\u5FFD\u7565\u8BE5\u6A21\u5757\uFF0C\u4E0D\u4F1A\u91CD\u590D\u6253\u5305\u4E86\uFF0C\u800C\u662F\u4F7F\u7528\u4E4B\u524D\u6253\u5305\u7684\u90A3\u4E2A\u6A21\u5757
          // reuseExistingChunk: true,
          minSize: 0, // \u63D0\u53D6\u4EE3\u7801\u4F53\u79EF\u5927\u4E8E0\u5C31\u63D0\u53D6\u51FA\u6765
          name: 'common',
        },
      },
    },
  },
};
`,paraId:35,tocIndex:5},{value:"tree shaking",paraId:36,tocIndex:6},{value:"(\u6447\u6811\u4F18\u5316)",paraId:36,tocIndex:6},{value:"\u5C06\u6A21\u5757\u4E2D\u5F15\u5165\u7684\u5185\u5BB9\u6253\u5305\uFF0C\u6CA1\u6709\u5F15\u5165\u7684\u7ED9\u5FFD\u7565\uFF0C\u6447\u6389\uFF08\u4E0D\u6253\u5305\u8FDB\u4EE3\u7801\uFF0C\u4F18\u5316\u6587\u4EF6\u5927\u5C0F\uFF09\u3002",paraId:37,tocIndex:6},{value:"\u53EA\u652F\u6301",paraId:37,tocIndex:6},{value:"es module",paraId:37,tocIndex:6},{value:"\u65B9\u5F0F\u7684\u5F15\u5165\uFF08\u9759\u6001\u5F15\u5165\u7684\u65B9\u5F0F\uFF09(\u4F9D\u8D56\u4E8E",paraId:37,tocIndex:6},{value:"ESModule",paraId:37,tocIndex:6},{value:"\u6A21\u5757\u7CFB\u7EDF\u7684\u9759\u6001\u7ED3\u6784\u7279\u6027\uFF0C\u5176\u4ED6\u6A21\u5757\u7CFB\u7EDF\u4E0D\u652F\u6301)\u3002",paraId:37,tocIndex:6},{value:"\u5728",paraId:37,tocIndex:6},{value:"mode\uFF1Adevelopment",paraId:37,tocIndex:6},{value:"\u6A21\u5F0F\u4E0B\u9700\u8981\u8BBE\u7F6E\u4EE5\u4E0B\u914D\u7F6E",paraId:37,tocIndex:6},{value:"usedExports: true",paraId:37,tocIndex:6},{value:"\uFF0C",paraId:37,tocIndex:6},{value:"production",paraId:37,tocIndex:6},{value:"\u6A21\u5F0F\u4E0B\u53EF\u4EE5\u4E0D\u914D\u7F6E\u3002",paraId:37,tocIndex:6},{value:"\u9488\u5BF9\u6A21\u5757\u4E2D\u9700\u8981\u5F15\u5165\u4F46\u662F\u6CA1\u6709\u5BFC\u51FA\u5185\u5BB9\u7684\u6A21\u5757\uFF08",paraId:37,tocIndex:6},{value:"import './style.less'",paraId:37,tocIndex:6},{value:"\uFF09\uFF0C",paraId:37,tocIndex:6},{value:"tree shaking",paraId:37,tocIndex:6},{value:"\u4F1A\u8BA4\u4E3A\u8BE5\u6A21\u5757\u6CA1\u6709\u5BFC\u51FA\uFF0C\u5F15\u7528\u5185\u5BB9\uFF0C\u81EA\u52A8\u5FFD\u7565\u6389\uFF0C\u56E0\u6B64\u6211\u4EEC\u9700\u8981\u5728 ",paraId:37,tocIndex:6},{value:"package.json",paraId:37,tocIndex:6},{value:" \u91CC\u9762\u914D\u7F6E ",paraId:37,tocIndex:6},{value:`"sideEffects": ['./*.less']`,paraId:37,tocIndex:6},{value:"\uFF0C\u4F7F\u8BE5\u6587\u4EF6\u4E0D\u4F7F\u7528",paraId:37,tocIndex:6},{value:"tree shaking",paraId:37,tocIndex:6},{value:"\u6253\u5305\uFF0C\u4EE5\u514D\u4EE3\u7801\u51FA\u73B0\u95EE\u9898\uFF0C\u6CA1\u6709\u5219\u8BBE\u7F6E\u4E3A",paraId:37,tocIndex:6},{value:"false",paraId:37,tocIndex:6},{value:"\u3002",paraId:37,tocIndex:6},{value:"development",paraId:37,tocIndex:6},{value:"\u6A21\u5F0F\u4E0B\uFF0C\u4E0D\u5F15\u7528\u7684\u4EE3\u7801\u4E5F\u4F1A\u6253\u5305\u5165\u6587\u4EF6\u4E2D\uFF0C\u662F\u56E0\u4E3A\u8981\u8C03\u8BD5\uFF0C\u5982\u679C\u5220\u9664\u4EE3\u7801\uFF0C\u5219",paraId:37,tocIndex:6},{value:"source map",paraId:37,tocIndex:6},{value:"\u5BF9\u5E94\u7684\u884C\u6570\u5C31\u4F1A\u4E0D\u6B63\u786E\u3002\u4F46\u662F\u6587\u4EF6\u4F1A\u6CE8\u660E\u4F7F\u7528\u4E86\u54EA\u4E9B\u5185\u5BB9\u3002",paraId:37,tocIndex:6},{value:"production",paraId:37,tocIndex:6},{value:"\u6A21\u5F0F\u4E0B\u4E0D\u5F15\u7528\u7684\u4EE3\u7801\u5C31\u4E0D\u4F1A\u6253\u5305\u5165\u6587\u4EF6\u3002",paraId:37,tocIndex:6},{value:"js",paraId:38,tocIndex:7},{value:"\u4E2D\u4F1A\u6709\u672A\u4F7F\u7528\u5230\u7684\u4EE3\u7801\uFF0C",paraId:38,tocIndex:7},{value:"css",paraId:38,tocIndex:7},{value:"\u4E2D\u4E5F\u4F1A\u6709\u672A\u88AB\u9875\u9762\u4F7F\u7528\u5230\u7684\u6837\u5F0F\uFF0C\u53EF\u4EE5\u901A\u8FC7",paraId:38,tocIndex:7},{value:"purgecss-webpack-plugin",paraId:38,tocIndex:7},{value:"\u63D2\u4EF6\u6253\u5305\u7684\u65F6\u5019\u79FB\u9664\u672A\u4F7F\u7528\u5230\u7684",paraId:38,tocIndex:7},{value:"css",paraId:38,tocIndex:7},{value:"\u6837\u5F0F\uFF0C\u8FD9\u4E2A\u63D2\u4EF6\u662F\u548C",paraId:38,tocIndex:7},{value:"mini-css-extract-plugin",paraId:38,tocIndex:7},{value:"\u63D2\u4EF6\u914D\u5408\u4F7F\u7528\u7684\uFF0C\u5728\u4E0A\u9762\u5DF2\u7ECF\u5B89\u88C5\u8FC7\uFF0C\u8FD8\u9700\u8981",paraId:38,tocIndex:7},{value:"glob-all",paraId:38,tocIndex:7},{value:"\u6765\u9009\u62E9\u8981\u68C0\u6D4B\u54EA\u4E9B\u6587\u4EF6\u91CC\u9762\u7684\u7C7B\u540D\u548C id \u8FD8\u6709\u6807\u7B7E\u540D\u79F0\u3002",paraId:38,tocIndex:7},{value:`yarn add purgecss-webpack-plugin glob-all -D
`,paraId:39,tocIndex:7},{value:"\u4FEE\u6539 ",paraId:40,tocIndex:7},{value:"webpack.common.js",paraId:40,tocIndex:7},{value:`const globAll = require('glob-all')
const PurgeCSSPlugin = require('purgecss-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')

const generatorPlugin = configs => {
    const plugins = [ // ... ];
    if (isProd) {
      plugins.push(
        // \u62BD\u79BBcss\u63D2\u4EF6
        new MiniCssExtractPlugin({
          filename: 'static/css/[name].[contenthash:8].css' // \u62BD\u79BBcss\u7684\u8F93\u51FA\u76EE\u5F55\u548C\u540D\u79F0
        }),
        // \u6E05\u7406\u65E0\u7528css
        new PurgeCSSPlugin({
          // \u68C0\u6D4Bsrc\u4E0B\u6240\u6709tsx\u6587\u4EF6\u548Cindex.html\u4E2D\u4F7F\u7528\u7684\u7C7B\u540D\u548Cid\u548C\u6807\u7B7E\u540D\u79F0
          // \u53EA\u6253\u5305\u8FD9\u4E9B\u6587\u4EF6\u4E2D\u7528\u5230\u7684\u6837\u5F0F
          paths: globAll.sync([
          \`\${path.join(__dirname, '../src')}/**/*.tsx\`,
              path.join(__dirname, '../index.html')
          ], {
          nodir: true
        }),
        defaultExtractor: content => content.match(/[\\w-/:]+(?<!:)/g) || [],
          // \u8BBE\u7F6E\u767D\u540D\u5355safelist
          safelist: {
            standard: [/^ant-/] // \u8FC7\u6EE4\u4EE5ant-\u5F00\u5934\u7684\u7C7B\u540D,\u54EA\u6015\u6CA1\u7528\u5230\u4E5F\u4E0D\u5220\u9664
          }
        }),
      );
  }
  return plugins;
}
`,paraId:41,tocIndex:7},{value:"\u8FD9\u4E2A\u4EE3\u7801\u91CC\u6D4B\u8BD5\u6CA1\u6210\u529F\uFF0C\u4E0D\u77E5\u9053\u54EA\u91CC\u914D\u7F6E\u6709\u95EE\u9898\u3002",paraId:42,tocIndex:7},{value:"\u5176\u5B9E\u52A0\u8F7D\u4E00\u4E2A\u9875\u9762\u7684\u65F6\u5019\u53EA\u9700\u8981\u516C\u5171\u8D44\u6E90\u548C\u5F53\u524D\u9875\u9762\u7684\u8D44\u6E90\u5C31\u53EF\u4EE5\u4E86\uFF0C\u5176\u4ED6\u9875\u9762\u8D44\u6E90\u53EF\u4EE5\u7B49\u4F7F\u7528\u5230\u7684\u65F6\u5019\u518D\u52A0\u8F7D\uFF0C\u53EF\u4EE5\u6709\u6548\u63D0\u5347\u9996\u5C4F\u52A0\u8F7D\u901F\u5EA6\u3002",paraId:43,tocIndex:8},{value:"webpack",paraId:44,tocIndex:8},{value:"\u9ED8\u8BA4\u652F\u6301\u8D44\u6E90\u61D2\u52A0\u8F7D\uFF0C\u53EA\u9700\u8981",paraId:44,tocIndex:8},{value:"\u5F15\u5165\u8D44\u6E90\u4F7F\u7528",paraId:44,tocIndex:8},{value:"import",paraId:44,tocIndex:8},{value:"\u8BED\u6CD5",paraId:44,tocIndex:8},{value:"\u6765\u5F15\u5165\u8D44\u6E90\uFF0C",paraId:44,tocIndex:8},{value:"webpack",paraId:44,tocIndex:8},{value:"\u6253\u5305\u7684\u65F6\u5019\u5C31\u4F1A",paraId:44,tocIndex:8},{value:"\u81EA\u52A8\u6253\u5305\u4E3A\u5355\u72EC\u7684\u8D44\u6E90\u6587\u4EF6",paraId:44,tocIndex:8},{value:"\uFF0C\u7B49",paraId:44,tocIndex:8},{value:"\u4F7F\u7528\u5230\u7684\u65F6\u5019\u52A8\u6001\u52A0\u8F7D",paraId:44,tocIndex:8},{value:"\u3002",paraId:44,tocIndex:8},{value:"\u8D44\u6E90\u61D2\u52A0\u8F7D\u53EF\u4EE5\u5206\u4E3A",paraId:45,tocIndex:8},{value:"\u8DEF\u7531\u61D2\u52A0\u8F7D",paraId:45,tocIndex:8},{value:"\u548C",paraId:45,tocIndex:8},{value:"\u7EC4\u4EF6\u61D2\u52A0\u8F7D",paraId:45,tocIndex:8},{value:"\u3002",paraId:45,tocIndex:8},{value:`const Home = () => import(/* webpackChunkName: "home" */ '@/pages/Home');
const About = () => import(/* webpackChunkName: "about" */ '@/pages/About');
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/about',
    name: 'About',
    component: About,
  },
];
`,paraId:46,tocIndex:9},{value:"\u8DEF\u7531\u61D2\u52A0\u8F7D",paraId:47,tocIndex:10},{value:"\u7684\u5B9E\u73B0\u539F\u7406\u662F\uFF0C",paraId:47,tocIndex:10},{value:"\u5C06\u4E0D\u540C\u7684\u8DEF\u7531\u5BF9\u5E94\u7684\u7EC4\u4EF6\u5206\u5272\u6210\u4E0D\u540C\u7684\u4EE3\u7801\u5757\uFF0C\u7136\u540E\u5F53\u8DEF\u7531\u88AB\u8BBF\u95EE\u7684\u65F6\u5019\u624D\u52A0\u8F7D\u5BF9\u5E94\u7684\u7EC4\u4EF6\u4EE3\u7801",paraId:47,tocIndex:10},{value:"\uFF0C\u8FD9\u6837\u5C31\u53EF\u4EE5\u5B9E\u73B0\u6309\u9700\u52A0\u8F7D\uFF0C\u51CF\u5C11\u5E94\u7528\u7684\u521D\u59CB\u52A0\u8F7D\u65F6\u95F4\u3002",paraId:47,tocIndex:10},{value:"\u8C03\u7528 import()",paraId:48,tocIndex:10},{value:" \u4E4B\u5904\uFF0C\u88AB\u4F5C\u4E3A\u5206\u79BB\u7684\u6A21\u5757\u8D77\u70B9\uFF0C\u610F\u601D\u662F\uFF0C\u88AB\u8BF7\u6C42\u7684\u6A21\u5757\u548C\u5B83\u5F15\u7528\u7684\u6240\u6709\u5B50\u6A21\u5757\uFF0C\u4F1A\u5206\u79BB\u5230\u4E00\u4E2A\u5355\u72EC\u7684 ",paraId:48,tocIndex:10},{value:"chunk",paraId:48,tocIndex:10},{value:" \u4E2D\u3002",paraId:48,tocIndex:10},{value:"webpackChunkName",paraId:49,tocIndex:10},{value:" \u4F5C\u7528\u662F ",paraId:49,tocIndex:10},{value:"webpack ",paraId:49,tocIndex:10},{value:"\u5728\u6253\u5305\u7684\u65F6\u5019\uFF0C\u5BF9\u5F02\u6B65\u5F15\u5165\u7684\u5E93\u4EE3\u7801\u8FDB\u884C\u4EE3\u7801\u5206\u5272\u65F6\uFF0C\u8BBE\u7F6E\u4EE3\u7801\u5757\u7684\u540D\u5B57\u3002",paraId:49,tocIndex:10},{value:"\u6709\u4E9B\u7EC4\u4EF6\u5E76\u4E0D\u662F\u4E00\u5F00\u59CB\u5C31\u9700\u8981\u6E32\u67D3\u7684",paraId:50,tocIndex:11},{value:"\uFF0C\u6BD4\u5982\u5F39\u7A97\uFF0C\u4E0B\u62C9\u83DC\u5355\u7B49\uFF0C\u8FD9\u4E9B\u7EC4\u4EF6",paraId:50,tocIndex:11},{value:"\u53EF\u4EE5\u7B49\u5230\u7528\u6237\u89E6\u53D1\u67D0\u4E2A\u4E8B\u4EF6\u7684\u65F6\u5019\u518D\u53BB\u52A0\u8F7D",paraId:50,tocIndex:11},{value:"\u3002\u6211\u4EEC\u53EF\u4EE5\u4F7F\u7528 ",paraId:50,tocIndex:11},{value:"React.lazy",paraId:50,tocIndex:11},{value:" \u51FD\u6570\u6765\u5B9E\u73B0\u3002",paraId:50,tocIndex:11},{value:`import React, { Suspense } from 'react';

const OtherComponent = React.lazy(() => import('./OtherComponent'));

function MyComponent() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <OtherComponent />
      </Suspense>
    </div>
  );
}
`,paraId:51,tocIndex:11},{value:"\u4E0A\u9762\u914D\u7F6E\u4E86\u8D44\u6E90\u61D2\u52A0\u8F7D\u540E\uFF0C\u867D\u7136\u63D0\u5347\u4E86\u9996\u5C4F\u6E32\u67D3\u901F\u5EA6\uFF0C\u4F46\u662F\u52A0\u8F7D\u5230\u8D44\u6E90\u7684\u65F6\u5019\u4F1A\u6709\u4E00\u4E2A\u53BB\u8BF7\u6C42\u8D44\u6E90\u7684\u5EF6\u65F6\uFF0C\u5982\u679C\u8D44\u6E90\u6BD4\u8F83\u5927\u4F1A\u51FA\u73B0\u5EF6\u8FDF\u5361\u987F\u73B0\u8C61\uFF0C\u53EF\u4EE5\u501F\u52A9",paraId:52,tocIndex:12},{value:"link",paraId:52,tocIndex:12},{value:"\u6807\u7B7E\u7684",paraId:52,tocIndex:12},{value:"rel",paraId:52,tocIndex:12},{value:"\u5C5E\u6027",paraId:52,tocIndex:12},{value:"prefetch",paraId:52,tocIndex:12},{value:"\u4E0E",paraId:52,tocIndex:12},{value:"preload",paraId:52,tocIndex:12},{value:"\uFF0C",paraId:52,tocIndex:12},{value:"link",paraId:52,tocIndex:12},{value:"\u6807\u7B7E\u9664\u4E86\u52A0\u8F7D",paraId:52,tocIndex:12},{value:"css",paraId:52,tocIndex:12},{value:"\u4E4B\u5916\u4E5F\u53EF\u4EE5\u52A0\u8F7D",paraId:52,tocIndex:12},{value:"js",paraId:52,tocIndex:12},{value:"\u8D44\u6E90\uFF0C\u8BBE\u7F6E",paraId:52,tocIndex:12},{value:"rel",paraId:52,tocIndex:12},{value:"\u5C5E\u6027\u53EF\u4EE5\u89C4\u5B9A",paraId:52,tocIndex:12},{value:"link",paraId:52,tocIndex:12},{value:`\u63D0\u524D\u52A0\u8F7D\u8D44\u6E90\uFF0C\u4F46\u662F\u52A0\u8F7D\u8D44\u6E90\u540E\u4E0D\u6267\u884C\uFF0C\u7B49\u7528\u5230\u4E86\u518D\u6267\u884C\u3002
`,paraId:52,tocIndex:12},{value:"rel",paraId:52,tocIndex:12},{value:"\u7684\u5C5E\u6027\u503C:",paraId:52,tocIndex:12},{value:"preload",paraId:53,tocIndex:12},{value:":\u9875\u9762\u5FC5\u5B9A\u9700\u8981\u7684\u8D44\u6E90\uFF0C\u6D4F\u89C8\u5668\u4E00\u5B9A\u4F1A\u52A0\u8F7D\u8FD9\u4E9B\u8D44\u6E90\u3002",paraId:53,tocIndex:12},{value:"prefetch",paraId:53,tocIndex:12},{value:": \u9875\u9762\u53EF\u80FD\u9700\u8981\u7684\u8D44\u6E90\uFF0C\u6D4F\u89C8\u5668\u53EF\u4EE5\u5728\u7A7A\u95F2\u65F6\u52A0\u8F7D\u8FD9\u4E9B\u8D44\u6E90\u3002",paraId:53,tocIndex:12},{value:"\u5BF9\u4E8E\u5F53\u524D\u9875\u9762\u5F88\u6709\u5FC5\u8981\u7684\u8D44\u6E90\u4F7F\u7528 ",paraId:54,tocIndex:12},{value:"preload",paraId:54,tocIndex:12},{value:" \uFF0C\u5BF9\u4E8E\u53EF\u80FD\u5728\u5C06\u6765\u7684\u9875\u9762\u4E2D\u4F7F\u7528\u7684\u8D44\u6E90\u4F7F\u7528 ",paraId:54,tocIndex:12},{value:"prefetch",paraId:54,tocIndex:12},{value:"\u3002",paraId:54,tocIndex:12},{value:"\u5728",paraId:55,tocIndex:12},{value:"import",paraId:55,tocIndex:12},{value:"\u5F15\u5165\u52A8\u6001\u8D44\u6E90\u65F6\u4F7F\u7528",paraId:55,tocIndex:12},{value:"webpack",paraId:55,tocIndex:12},{value:"\u7684\u9B54\u6CD5\u6CE8\u91CA\u6765\u8BBE\u7F6E ",paraId:55,tocIndex:12},{value:"\u9884\u83B7\u53D6",paraId:55,tocIndex:12},{value:" \u548C ",paraId:55,tocIndex:12},{value:"\u9884\u52A0\u8F7D",paraId:55,tocIndex:12},{value:"\u3002",paraId:55,tocIndex:12},{value:`// \u5355\u4E2A\u76EE\u6807
import(
  /* webpackChunkName: "my-chunk-name" */ // \u8D44\u6E90\u6253\u5305\u540E\u7684\u6587\u4EF6chunkname
  /* webpackPrefetch: true */ // \u5F00\u542Fprefetch\u9884\u83B7\u53D6
  /* webpackPreload: true */ // \u5F00\u542Fpreload\u9884\u83B7\u53D6
  './module'
);
`,paraId:56,tocIndex:12},{value:"\u524D\u7AEF\u4EE3\u7801\u5728\u6D4F\u89C8\u5668\u8FD0\u884C\uFF0C\u9700\u8981\u4ECE\u670D\u52A1\u5668\u628A",paraId:57,tocIndex:13},{value:"html",paraId:57,tocIndex:13},{value:"\uFF0C",paraId:57,tocIndex:13},{value:"css",paraId:57,tocIndex:13},{value:"\uFF0C",paraId:57,tocIndex:13},{value:"js",paraId:57,tocIndex:13},{value:"\u8D44\u6E90\u4E0B\u8F7D\u6267\u884C\uFF0C\u4E0B\u8F7D\u7684\u8D44\u6E90\u4F53\u79EF\u8D8A\u5C0F\uFF0C\u9875\u9762\u52A0\u8F7D\u901F\u5EA6\u5C31\u4F1A\u8D8A\u5FEB\u3002\u4E00\u822C\u4F1A\u91C7\u7528 ",paraId:57,tocIndex:13},{value:"gzip",paraId:57,tocIndex:13},{value:" \u538B\u7F29\uFF0C\u73B0\u5728\u5927\u90E8\u5206\u6D4F\u89C8\u5668\u548C\u670D\u52A1\u5668\u90FD\u652F\u6301 ",paraId:57,tocIndex:13},{value:"gzip",paraId:57,tocIndex:13},{value:"\uFF0C\u53EF\u4EE5\u6709\u6548\u51CF\u5C11\u9759\u6001\u8D44\u6E90\u6587\u4EF6\u5927\u5C0F\uFF0C\u538B\u7F29\u7387\u5728 ",paraId:57,tocIndex:13},{value:"70%",paraId:57,tocIndex:13},{value:" \u5DE6\u53F3\u3002",paraId:57,tocIndex:13},{value:"nginx",paraId:58,tocIndex:13},{value:" \u53EF\u4EE5\u914D\u7F6E ",paraId:58,tocIndex:13},{value:"gzip: on",paraId:58,tocIndex:13},{value:"\u6765\u5F00\u542F\u538B\u7F29\uFF0C\u4F46\u662F\u53EA\u5728",paraId:58,tocIndex:13},{value:"nginx",paraId:58,tocIndex:13},{value:"\u5C42\u9762\u5F00\u542F\uFF0C\u4F1A\u5728\u6BCF\u6B21\u8BF7\u6C42\u8D44\u6E90\u65F6\u90FD\u5BF9\u8D44\u6E90\u8FDB\u884C\u538B\u7F29\uFF0C\u538B\u7F29\u6587\u4EF6\u4F1A\u9700\u8981\u65F6\u95F4\u548C\u5360\u7528\u670D\u52A1\u5668 ",paraId:58,tocIndex:13},{value:"cpu",paraId:58,tocIndex:13},{value:" \u8D44\u6E90\uFF0C\u66F4\u597D\u7684\u65B9\u5F0F\u662F\u524D\u7AEF\u5728\u6253\u5305\u7684\u65F6\u5019\u76F4\u63A5\u751F\u6210 ",paraId:58,tocIndex:13},{value:"gzip",paraId:58,tocIndex:13},{value:" \u8D44\u6E90\uFF0C\u670D\u52A1\u5668\u63A5\u6536\u5230\u8BF7\u6C42\uFF0C\u53EF\u4EE5\u76F4\u63A5\u628A\u5BF9\u5E94\u538B\u7F29\u597D\u7684 ",paraId:58,tocIndex:13},{value:"gzip",paraId:58,tocIndex:13},{value:" \u6587\u4EF6\u8FD4\u56DE\u7ED9\u6D4F\u89C8\u5668\uFF0C\u8282\u7701\u65F6\u95F4\u548C ",paraId:58,tocIndex:13},{value:"cpu",paraId:58,tocIndex:13},{value:"\u3002",paraId:58,tocIndex:13},{value:"webpack",paraId:59,tocIndex:13},{value:"\u53EF\u4EE5\u501F\u52A9",paraId:59,tocIndex:13},{value:"compression-webpack-plugin",paraId:59,tocIndex:13},{value:" \u63D2\u4EF6\u5728\u6253\u5305\u65F6\u751F\u6210 ",paraId:59,tocIndex:13},{value:"gzip",paraId:59,tocIndex:13},{value:" \u6587\u4EF6\u3002",paraId:59,tocIndex:13},{value:`yarn add compression-webpack-plugin -D
`,paraId:60,tocIndex:13},{value:`// webpack.common.js
const CompressionPlugin  = require('compression-webpack-plugin')

const generatorPlugin = configs => {
    const plugins = [ // ... ];
    if (isProd) {
    plugins.push(
      new CompressionPlugin({
        test: /.(js|css)$/, // \u53EA\u751F\u6210css\uFF0Cjs\u538B\u7F29\u6587\u4EF6
        filename: '[path][base].gz', // \u6587\u4EF6\u547D\u540D
        algorithm: 'gzip', // \u538B\u7F29\u683C\u5F0F\uFF0C\u9ED8\u8BA4\u662Fgzip
        threshold: 10240, // \u53EA\u6709\u5927\u5C0F\u5927\u4E8E\u8BE5\u503C\u7684\u8D44\u6E90\u4F1A\u88AB\u5904\u7406\u3002\u9ED8\u8BA4\u503C\u662F 10k
        minRatio: 0.8 // \u538B\u7F29\u7387\uFF0C\u9ED8\u8BA4\u503C\u662F 0.8
      })
    );
  }
  return plugins;
}
`,paraId:61,tocIndex:13},{value:"\u914D\u7F6E\u5B8C\u6210\u540E\u518D\u6253\u5305\uFF0C\u53EF\u4EE5\u770B\u5230\u6253\u5305\u540E",paraId:62,tocIndex:13},{value:"js",paraId:62,tocIndex:13},{value:"\u7684\u76EE\u5F55\u4E0B\u591A\u4E86\u4E00\u4E2A ",paraId:62,tocIndex:13},{value:".gz",paraId:62,tocIndex:13},{value:" \u7ED3\u5C3E\u7684\u6587\u4EF6\u3002",paraId:62,tocIndex:13}];e.d(a,["texts",0,n])})}]);
