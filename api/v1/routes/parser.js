const fs = require('fs');
const path = require('path');

class Parser {
  constructor(file) {
    this.file = file;
    this.parsedConfig = {};
  }

  readConfig() {
    try {
      const configFile = fs.readFileSync(this.file, 'utf8');
      const config = JSON.parse(configFile);
      this.parsedConfig = config;
    } catch (error) {
      console.error(`Error parsing file: ${error.message}`);
    }
  }

  getCacheConfig() {
    return this.parsedConfig.cache;
  }

  getRedisConfig() {
    return this.parsedConfig.redis;
  }
}

module.exports = Parser;