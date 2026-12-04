export const catalogCategories = [
  'Decor', 'Catering', 'Photography', 'CCTV', 'Invitations'
]

export const seedServices = [
  { id: 'SVC-001', vendorId: 'V-001', name: 'Royal Floral Stage Decor', category: 'Decor', price: 85000, unit: 'package', description: 'Mandap, stage, entrance and floral styling.' },
  { id: 'SVC-002', vendorId: 'V-001', name: 'Pastel Reception Decor', category: 'Decor', price: 62000, unit: 'package', description: 'Reception stage, backdrop and table decor.' },
  { id: 'SVC-003', vendorId: 'V-002', name: 'Premium Veg Catering', category: 'Catering', price: 1250, unit: 'per plate', description: 'Welcome drinks, 12 items, dessert counter.' },
  { id: 'SVC-004', vendorId: 'V-002', name: 'Live Food Counters', category: 'Catering', price: 45000, unit: 'package', description: 'Chaat, pasta, grill and dessert counters.' },
  { id: 'SVC-005', vendorId: 'V-003', name: 'Cinematic Wedding Film', category: 'Photography', price: 95000, unit: 'package', description: 'Two-day coverage, teaser and highlight film.' },
  { id: 'SVC-006', vendorId: 'V-003', name: 'Traditional Photography', category: 'Photography', price: 55000, unit: 'package', description: 'Two photographers and edited album.' },
  { id: 'SVC-007', vendorId: 'V-004', name: '4K CCTV Coverage', category: 'CCTV', price: 28000, unit: 'package', description: 'Eight cameras, DVR and event-day operator.' },
  { id: 'SVC-008', vendorId: 'V-004', name: 'Drone Surveillance Add-on', category: 'CCTV', price: 18000, unit: 'package', description: 'Aerial coverage for outdoor ceremonies.' },
  { id: 'SVC-009', vendorId: 'V-005', name: 'Letterpress Invitation Set', category: 'Invitations', price: 180, unit: 'per card', description: 'Premium textured card with envelope.' },
  { id: 'SVC-010', vendorId: 'V-005', name: 'Digital Invitation Website', category: 'Invitations', price: 12000, unit: 'package', description: 'RSVP page, gallery and event details.' }
]

export const seedUsers = [
  { id: 'U-001', name: 'Aarav Sharma', email: 'customer@demo.com', password: 'demo123', role: 'customer', phone: '9876543210' },
  { id: 'U-002', name: 'Priya Admin', username: 'admin', email: 'admin@demo.com', password: 'admin123', role: 'admin', phone: '9876543211' },
  { id: 'U-003', name: 'Bloom Decor', email: 'vendor@demo.com', password: 'demo123', role: 'vendor', vendorId: 'V-001', phone: '9876543212' }
]

export const seedVendors = [
  { id: 'V-001', name: 'Bloom Decor Studio', category: 'Decor', email: 'bloom@wedding.app', phone: '9000000001', status: 'Active' },
  { id: 'V-002', name: 'Spice Route Caterers', category: 'Catering', email: 'spice@wedding.app', phone: '9000000002', status: 'Active' },
  { id: 'V-003', name: 'Lens & Light Media', category: 'Photography', email: 'lens@wedding.app', phone: '9000000003', status: 'Active' },
  { id: 'V-004', name: 'SecureVision CCTV', category: 'CCTV', email: 'secure@wedding.app', phone: '9000000004', status: 'Active' },
  { id: 'V-005', name: 'Paper & Petal Invites', category: 'Invitations', email: 'paper@wedding.app', phone: '9000000005', status: 'Active' }
]

export const seedBookings = [
  {
    id: 'BK-1001', customerId: 'U-001', customerName: 'Aarav Sharma', eventDate: '2026-12-18',
    venue: 'The Grand Palace, Mumbai', guests: 250, status: 'Confirmed', createdAt: '2026-11-01',
    notes: null,
    items: [
      { serviceId: 'SVC-001', name: 'Royal Floral Stage Decor', category: 'Decor', price: 85000, quantity: 1 },
      { serviceId: 'SVC-003', name: 'Premium Veg Catering', category: 'Catering', price: 1250, quantity: 250 }
    ]
  },
  {
    id: 'BK-1002', customerId: 'U-001', customerName: 'Aarav Sharma', eventDate: '2027-02-14',
    venue: 'Lakshmi Mahal, Erode', guests: 200, status: 'Pending', createdAt: '2026-11-17',
    notes: 'Evening reception',
    items: [
      { serviceId: 'SVC-002', name: 'Pastel Reception Decor', category: 'Decor', price: 62000, quantity: 1 },
      { serviceId: 'SVC-003', name: 'Premium Veg Catering', category: 'Catering', price: 1250, quantity: 200 }
    ]
  }
]

export const seedPayments = [
  { id: 'PAY-2001', bookingId: 'BK-1001', date: '2026-11-02', type: 'Advance', method: 'UPI', amount: 50000, note: 'Booking advance' },
  { id: 'PAY-2002', bookingId: 'BK-1001', date: '2026-11-08', type: 'Vendor Payment', method: 'Bank Transfer', amount: 35000, note: 'Decor vendor advance' }
]

export const seedTasks = [
  { id: 'T-001', bookingId: 'BK-1001', title: 'Finalize guest list', dueDate: '2026-11-20', done: true },
  { id: 'T-002', bookingId: 'BK-1001', title: 'Confirm caterer menu tasting', dueDate: '2026-11-25', done: false },
  { id: 'T-003', bookingId: 'BK-1001', title: 'Send digital invitations', dueDate: '2026-12-01', done: false }
]

export const seedTables = [
  { id: 'TB-001', bookingId: 'BK-1001', name: 'Family Table 1', capacity: 10 },
  { id: 'TB-002', bookingId: 'BK-1001', name: 'Friends Table 1', capacity: 10 }
]

export const seedGuests = [
  { id: 'G-001', bookingId: 'BK-1001', name: 'Rahul Sharma', tableId: 'TB-001' },
  { id: 'G-002', bookingId: 'BK-1001', name: 'Ananya Sharma', tableId: 'TB-001' },
  { id: 'G-003', bookingId: 'BK-1001', name: 'Karan Mehta', tableId: 'TB-002' }
]
