/**
 * Redis Cache Service
 * Handles caching with Redis for API responses
 */

const redis = require('redis');

// Redis client
let redisClient = null;

// Cache configuration
const CACHE_CONFIG = {
  // Default TTL in seconds
  DEFAULT_TTL: 300, // 5 minutes
  // Route-specific TTL
  ROUTE_TTL: {
    'flights': 180, // 3 minutes for flight searches
    'hotels': 600, // 10 minutes for hotels
    'cars': 600, // 10 minutes for cars
    'deals': 900, // 15 minutes for deals
    'destinations': 3600, // 1 hour for destinations
  }
};

// Create Redis client
const createRedisClient = async () => {
  try {
    redisClient = redis.createClient({
      url: process.env.REDIS_URL || 'redis://localhost:6379',
      socket: {
        reconnectStrategy: (retries) => {
          if (retries > 10) {
            console.error('Redis reconnection failed after 10 attempts');
            return new Error('Redis reconnection failed');
          }
          return Math.min(retries * 100, 3000);
        }
      }
    });

    redisClient.on('error', (err) => console.error('Redis Client Error:', err));
    redisClient.on('connect', () => console.log('Redis connected'));
    redisClient.on('ready', () => console.log('Redis ready'));

    await redisClient.connect();
    return redisClient;
  } catch (error) {
    console.error('Failed to create Redis client:', error);
    return null;
  }
};

// Get cache key
const getCacheKey = (prefix, key) => {
  return `flight-booking:${prefix}:${key}`;
};

// Get TTL for a route
const getTTL = (routePrefix) => {
  return CACHE_CONFIG.ROUTE_TTL[routePrefix] || CACHE_CONFIG.DEFAULT_TTL;
};

// Cache middleware factory
const cacheMiddleware = (routePrefix, ttl) => {
  return async (req, res, next) => {
    // Only cache GET requests
    if (req.method !== 'GET') {
      return next();
    }

    // Skip if Redis not available
    if (!redisClient || !redisClient.isOpen) {
      return next();
    }

    // Generate cache key from query params
    const cacheKey = getCacheKey(routePrefix, req.originalUrl);

    try {
      const cachedData = await redisClient.get(cacheKey);

      if (cachedData) {
        console.log(`Cache HIT: ${cacheKey}`);
        return res.json(JSON.parse(cachedData));
      }

      console.log(`Cache MISS: ${cacheKey}`);

      // Override res.json to cache the response
      const originalJson = res.json.bind(res);
      const customTtl = ttl || getTTL(routePrefix);

      res.json = (data) => {
        // Cache successful responses
        if (data && data.success !== false) {
          redisClient.setEx(cacheKey, customTtl, JSON.stringify(data))
            .then(() => console.log(`Cached: ${cacheKey}`))
            .catch(err => console.error('Cache set error:', err));
        }
        return originalJson(data);
      };

      next();
    } catch (error) {
      console.error('Cache middleware error:', error);
      next();
    }
  };
};

// Cache functions
const cache = {
  // Get value from cache
  async get(key) {
    if (!redisClient || !redisClient.isOpen) return null;
    try {
      const data = await redisClient.get(getCacheKey('custom', key));
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  },

  // Set value in cache
  async set(key, value, ttl = CACHE_CONFIG.DEFAULT_TTL) {
    if (!redisClient || !redisClient.isOpen) return false;
    try {
      await redisClient.setEx(getCacheKey('custom', key), ttl, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Cache set error:', error);
      return false;
    }
  },

  // Delete value from cache
  async del(key) {
    if (!redisClient || !redisClient.isOpen) return false;
    try {
      await redisClient.del(getCacheKey('custom', key));
      return true;
    } catch (error) {
      console.error('Cache delete error:', error);
      return false;
    }
  },

  // Clear all cache
  async clear(pattern = '*') {
    if (!redisClient || !redisClient.isOpen) return false;
    try {
      const keys = await redisClient.keys(getCacheKey('*', pattern));
      if (keys.length > 0) {
        await redisClient.del(keys);
      }
      return true;
    } catch (error) {
      console.error('Cache clear error:', error);
      return false;
    }
  },

  // Invalidate cache by prefix
  async invalidatePrefix(prefix) {
    if (!redisClient || !redisClient.isOpen) return false;
    try {
      const keys = await redisClient.keys(`flight-booking:${prefix}:*`);
      if (keys.length > 0) {
        await redisClient.del(keys);
        console.log(`Invalidated ${keys.length} keys for prefix: ${prefix}`);
      }
      return true;
    } catch (error) {
      console.error('Cache invalidate error:', error);
      return false;
    }
  }
};

module.exports = {
  createRedisClient,
  cacheMiddleware,
  cache,
  CACHE_CONFIG
};
