import * as redis from 'redis';

const client = redis.createClient();

class CacheService {
  static async set(key: string, value: string): Promise<void> {
    client.set(key, value, (err) => {
      if (err) throw err;
    });
  }

  static async get(key: string): Promise<string | null> {
    return new Promise((resolve, reject) => {
      client.get(key, (err, reply) => {
        if (err) reject(err);
        resolve(reply);
      });
    });
  }
}

export default CacheService;