export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage may be unavailable */
  }
}

export const STORAGE_KEYS = {
  cart: 'saffrano.cart.v1',
  wishlist: 'saffrano.wishlist.v1',
  users: 'saffrano.users.v1',
  session: 'saffrano.session.v1',
  orders: 'saffrano.orders.v1',
  reservations: 'saffrano.reservations.v1',
  reviews: 'saffrano.reviews.v1',
  newsletter: 'saffrano.newsletter.v1',
  enquiries: 'saffrano.enquiries.v1',
  coupon: 'saffrano.coupon.v1',
} as const
