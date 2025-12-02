import { createClient, RedisClientType } from 'redis';

const redisConfig = {
  socket: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
  },
  password: process.env.REDIS_PASSWORD,
};

export let redisClient: RedisClientType;

export async function connectRedis(): Promise<void> {
  try {
    redisClient = createClient(redisConfig);

    redisClient.on('error', (err) => {
      console.error('Redis Client Error:', err);
    });

    redisClient.on('connect', () => {
      console.log('✓ Redis connection established successfully');
    });

    redisClient.on('reconnecting', () => {
      console.log('Redis client reconnecting...');
    });

    await redisClient.connect();
  } catch (error) {
    console.error('✗ Failed to connect to Redis:', error);
    throw error;
  }
}

export async function disconnectRedis(): Promise<void> {
  if (redisClient) {
    await redisClient.quit();
    console.log('Redis connection closed');
  }
}

// Presence management helpers
export async function setUserOnline(userId: number, socketId: string): Promise<void> {
  const key = `user:${userId}:online`;
  await redisClient.set(key, socketId, { EX: 3600 }); // Expire after 1 hour
}

export async function setUserOffline(userId: number): Promise<void> {
  const key = `user:${userId}:online`;
  await redisClient.del(key);
}

export async function isUserOnline(userId: number): Promise<boolean> {
  const key = `user:${userId}:online`;
  const result = await redisClient.get(key);
  return result !== null;
}

export async function getUserSocketId(userId: number): Promise<string | null> {
  const key = `user:${userId}:online`;
  return await redisClient.get(key);
}

export async function getOnlineUsers(): Promise<number[]> {
  const keys = await redisClient.keys('user:*:online');
  return keys.map((key) => {
    const match = key.match(/user:(\d+):online/);
    return match ? parseInt(match[1], 10) : null;
  }).filter((id): id is number => id !== null);
}
