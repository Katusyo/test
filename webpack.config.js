import path from "node:path";

export default {
  mode: "development",
  entry: ["./src/capitalize.js", "./src/reverseString.js", "./src/calculator.js", "./src/caesarCipher.js", "./src/analyzeArray"],
  output: {
    filename: "bundle.js",
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
  },
};