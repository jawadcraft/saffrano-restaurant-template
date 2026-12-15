import type { CartLine, Order, Reservation, UserAccount } from '../types'

function line(
  key: string,
  slug: string,
  name: string,
  kind: 'dish' | 'provision',
  image: string,
  unitPrice: number,
  qty: number,
): CartLine {
  return { key, slug, name, kind, image, unitPrice, qty, selections: [], addons: [] }
}

export const demoUser: UserAccount = {
  name: 'Ayesha Khan',
  email: 'demo@saffrano.pk',
  password: 'saffrano',
  phone: '+92 300 1234567',
  joined: '2024-03-12',
}

export const demoOrders: Order[] = [
  {
    id: 'SAF-2621',
    createdAt: '2026-12-06T18:10:00.000Z',
    status: 'preparing',
    fulfilment: {
      method: 'pickup',
      location: 'copenhagen',
      date: '2026-12-07',
      time: '18:30',
    },
    customer: {
      firstName: 'Ayesha',
      lastName: 'Khan',
      email: 'demo@saffrano.pk',
      phone: '+92 300 1234567',
    },
    items: [
      line('seq-bread', 'sourdough-cultured-butter', 'Sourdough Naan & Cultured Butter', 'provision', 'bread', 950, 1),
      line('seq-oil', 'cold-pressed-rapeseed-oil', 'Cold-Pressed Rapeseed Oil', 'provision', 'oil', 1250, 1),
    ],
    totals: { subtotal: 2200, discount: 220, delivery: 0, total: 1980 },
    couponCode: 'WELCOME10',
    userEmail: 'demo@saffrano.pk',
    notes: 'Leave with the host desk, thank you.',
  },
  {
    id: 'SAF-2608',
    createdAt: '2026-11-21T09:42:00.000Z',
    status: 'completed',
    fulfilment: {
      method: 'delivery',
      address: 'House 24, Street 7, DHA Phase 5',
      postal: '54810',
      city: 'Lahore',
      date: '2026-11-22',
      time: '12:00 – 13:00',
    },
    customer: {
      firstName: 'Ayesha',
      lastName: 'Khan',
      email: 'demo@saffrano.pk',
      phone: '+92 300 1234567',
    },
    items: [
      line('seq-gift', 'saffrano-table-gift', 'The Saffrano Table', 'provision', 'service-canapes', 8950, 1),
    ],
    totals: { subtotal: 8950, discount: 0, delivery: 0, total: 8950 },
    userEmail: 'demo@saffrano.pk',
  },
]

export const demoReservations: Reservation[] = [
  {
    id: 'SAF-R-2038',
    location: 'copenhagen',
    guests: 2,
    date: '2026-12-18',
    time: '19:30',
    name: 'Ayesha Khan',
    email: 'demo@saffrano.pk',
    phone: '+92 300 1234567',
    occasion: 'Anniversary',
    dietary: 'No shellfish',
    notes: 'Quiet corner if possible.',
    createdAt: '2026-11-30T10:15:00.000Z',
    status: 'confirmed',
    userEmail: 'demo@saffrano.pk',
  },
]
