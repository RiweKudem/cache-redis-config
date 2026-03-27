// types.ts
import { RedisClusterOptions } from 'ioredis';

interface Config {
  port: number;
  host: string;
  cluster: boolean;
}

interface RedisConfig extends Config {
  password?: string;
  family?: 4 | 6;
}

interface RedisClusterConfig extends Config {
  nodes: string[];
  redisOptions?: RedisClusterOptions;
}

interface RedisConfigWithCluster extends RedisConfig {
  cluster: true;
  nodes: string[];
  redisOptions?: RedisClusterOptions;
}

export type { Config, RedisConfig, RedisClusterConfig, RedisConfigWithCluster };