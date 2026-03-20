# cache-redis-config

## Description

A simple and efficient Redis configuration management library for Node.js applications. It provides a convenient way to manage Redis connections and cache configuration in your projects.

## Features

* **Automatic Redis connection management**: Easily connect to Redis and manage multiple connections with a single configuration file.
* **Cache configuration**: Store and retrieve cache configuration values with ease.
* **Support for various Redis configurations**: Supports single and cluster Redis configurations.
* **Error handling**: Thoroughly tested and error-free Redis connection handling.

## Technologies Used

* **Node.js**: The project is built on top of Node.js.
* **Redis**: The library interacts with Redis to store and retrieve cache configuration.
* **ESLint**: Code is following the AirBNB style guide and is compatible with ESLint.

## Installation

### Prerequisites
* Node.js (14.17.0+) installed on your machine.

### Install the library

```bash
npm install cache-redis-config
```

### Example Usage

```javascript
const cacheRedisConfig = require('cache-redis-config');

const redisConfig = {
  host: 'localhost',
  port: 6379,
  database: 0,
  password: 'password',
  options: {
    retryTimeout: 1000,
    retryCount: 3,
  },
};

const cache = new cacheRedisConfig(redisConfig);

// Create a key-value store
cache.createStore('my-store');

// Set a value
cache.set('my-store', 'key', 'value');

// Get a value
const value = cache.get('my-store', 'key');

// Delete a value
cache.del('my-store', 'key');

// List all available stores
cache.listStores();
```

## Contributing

If you'd like to contribute to the project, please create a new issue to discuss your ideas. 

## License

MIT License

Copyright (c) 2022 [Author Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.