module.exports = function (api) {
  api.cache(true);
  return {
    // NativeWind provides a Babel PRESET (not a plugin)
    presets: ['babel-preset-expo', 'nativewind/babel'],
  };
};
