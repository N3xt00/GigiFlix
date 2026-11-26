interface CacheEntry<T> {
  data: T
  expiry: number
}

const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

class TmdbCache {
  private cache = new Map<string, CacheEntry<unknown>>()

  get<T>(key: string): T | null {
    const entry = this.cache.get(key) as CacheEntry<T> | undefined
    if (!entry) return null
    if (Date.now() > entry.expiry) {
      this.cache.delete(key)
      return null
    }
    return entry.data
  }

  set<T>(key: string, data: T, ttl = CACHE_TTL): void {
    this.cache.set(key, { data, expiry: Date.now() + ttl })
  }

  delete(key: string): void {
    this.cache.delete(key)
  }

  clear(): void {
    this.cache.clear()
  }
}

export const tmdbCache = new TmdbCache()
