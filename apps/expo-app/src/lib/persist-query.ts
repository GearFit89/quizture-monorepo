<<<<<<< HEAD
import { QueryClient } from '@tanstack/react-query'
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
import { persistQueryClient } from '@tanstack/react-query-persist-client'
import { asyncGet, storage } from './storage'
=======
import { QueryClient } from '@tanstack/react-query';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { asyncGet, storage } from './storage';

>>>>>>> dbdb2c36fbd59b77bd5d5681b72dd912c266e73a

export const clientPersister = createAsyncStoragePersister({
  storage: {
    setItem: (key, value) => {
      storage.set(key, value)
      return Promise.resolve()
    },
    getItem: (key) => {
      if (storage.type === 'async') {
        return asyncGet(key)
      }
      const value = storage.get(key)

      return Promise.resolve(value ?? null)
    },

    removeItem: (key) => {
      storage.del(key)
      return Promise.resolve()
    },
  },
})

export const queryClient = new QueryClient({
  defaultOptions: {

    queries: {
      gcTime: 1000 * 60 * 60 * 24, // 24 hours
      networkMode: 'offlineFirst' // Cause netowork request to avoid the error state
    },
  },
})
