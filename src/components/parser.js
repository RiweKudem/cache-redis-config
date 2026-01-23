const fs = require('fs');
const path = require('path');
const chalk = require('chalk');

const configPath = path.join(__dirname, 'config');

function parseConfig(filePath) {
  try {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const config = JSON.parse(fileContent);
    return config;
  } catch (error) {
    console.error(chalk.red(`Error parsing configuration file at ${filePath}: ${error.message}`));
    process.exit(1);
  }
}

function getConfig() {
  let file = path.join(configPath, 'config.json');
  if (!fs.existsSync(file)) {
    file = path.join(configPath, 'default.json');
  }
  const config = parseConfig(file);
  Object.keys(config).forEach((key) => {
    if (typeof config[key] === 'object') {
      config[key] = parseConfig(path.join(configPath, config[key]));
    }
  });
  return config;
}

module.exports = getConfig();