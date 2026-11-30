const fs = require("fs");
const path = require("path");

const dataFolder = path.join(__dirname, "..", "data");

function readData(fileName) {
  const text = fs.readFileSync(path.join(dataFolder, fileName), "utf8");
  return JSON.parse(text);
}

function writeData(fileName, data) {
  fs.writeFileSync(
    path.join(dataFolder, fileName),
    JSON.stringify(data, null, 2)
  );
}

module.exports = { readData, writeData };