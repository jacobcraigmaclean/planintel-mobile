import AsyncStorage from '@react-native-async-storage/async-storage';

const CACHE_PREFIX = '@planintel_cache:';
const CACHE_EXPIRY_HOURS = 24;

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

export const cacheUtils = {
  /**
   * Store data in cache with timestamp
   */
  async set<T>(key: string, data: T): Promise<void> {
    try {
      const cacheEntry: CacheEntry<T> = {
        data,
        timestamp: Date.now(),
      };
      await AsyncStorage.setItem(
        `${CACHE_PREFIX}${key}`,
        JSON.stringify(cacheEntry)
      );
    } catch (error) {
      console.error('Cache set error:', error);
    }
  },

  /**
   * Retrieve data from cache if not expired
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const cached = await AsyncStorage.getItem(`${CACHE_PREFIX}${key}`);

      if (!cached) {
        return null;
      }

      const cacheEntry: CacheEntry<T> = JSON.parse(cached);
      const now = Date.now();
      const expiryTime = CACHE_EXPIRY_HOURS * 60 * 60 * 1000;

      // Check if cache is expired
      if (now - cacheEntry.timestamp > expiryTime) {
        await this.remove(key);
        return null;
      }

      return cacheEntry.data;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  },

  /**
   * Remove item from cache
   */
  async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(`${CACHE_PREFIX}${key}`);
    } catch (error) {
      console.error('Cache remove error:', error);
    }
  },

  /**
   * Clear all cache
   */
  async clear(): Promise<void> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const cacheKeys = keys.filter(key => key.startsWith(CACHE_PREFIX));
      await AsyncStorage.multiRemove(cacheKeys);
    } catch (error) {
      console.error('Cache clear error:', error);
    }
  },

  /**
   * Check if cache exists and is valid
   */
  async isValid(key: string): Promise<boolean> {
    const data = await this.get(key);
    return data !== null;
  },
};

export const CACHE_KEYS = {
  PROVIDERS: 'providers',
  APPOINTMENTS: 'appointments',
  MEDICATIONS: 'medications',
  USER_PROFILE: 'user_profile',
} as const;
