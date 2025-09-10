module.exports = {
  presets: ["babel-preset-expo"],
  plugins: [
    "babel-plugin-transform-typescript-metadata",
    [
      "module-resolver",
      {
        extensions: [".js", ".jsx", ".ts", ".tsx"],
        alias: {
          "@core/*": ["./src/core/*"],
          "@data/*": ["./src/data/*"],
          "@domain/*": ["./src/domain/*"],
          "@hooks/*": ["./src/hooks/*"],
          "@presentation/*": ["./src/presentation/*"],
          "@redux/*": ["./src/redux/*"],
          "@utils/*": ["./src/utils/*"],
        },
      },
    ],
    [
      "module:react-native-dotenv",
      {
        envName: "APP_ENV",
        moduleName: "@env",
        path: ".env",
        safe: true,
        allowUndefined: true,
        verbose: false,
      },
    ],
  ],
};
