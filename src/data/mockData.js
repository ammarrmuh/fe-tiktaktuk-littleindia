// ============================================================
// MOCK DATA — TikTakTuk
// Ganti semua ini dengan API call di TK04 (backend implementation)
// ============================================================

// ---- USER ACCOUNTS ----
export const users = [
  { user_id: 'u1', username: 'admin1', password: 'admin123', role: 'admin' },
  { user_id: 'u2', username: 'organizer1', password: 'org123', role: 'organizer' },
  { user_id: 'u3', username: 'organizer2', password: 'org123', role: 'organizer' },
  { user_id: 'u4', username: 'customer1', password: 'cust123', role: 'customer' },
  { user_id: 'u5', username: 'customer2', password: 'cust123', role: 'customer' },
];

// ---- CUSTOMERS ----
export const customers = [
  { customer_id: 'cust_001', full_name: 'Budi Santoso', email: 'budi@example.com', phone_number: '+62812345678', user_id: 'u4' },
  { customer_id: 'cust_002', full_name: 'Siti Rahayu', email: 'siti@example.com', phone_number: '+62898765432', user_id: 'u5' },
];

// ---- ORGANIZERS ----
export const organizers = [
  { organizer_id: 'org_001', organizer_name: 'Andi Wijaya', contact_email: 'organizer1@example.com', user_id: 'u2' },
  { organizer_id: 'org_002', organizer_name: 'Dewi Lestari Events', contact_email: 'organizer2@example.com', user_id: 'u3' },
];

// ---- VENUES ----
// TODO: Diimplementasi oleh partner (Feature 5 & 6)
export const venues = [
  { venue_id: 'v1', venue_name: 'Jakarta Convention Center', capacity: 1000, address: 'Jl. Gatot Subroto No.1', city: 'Jakarta', has_reserved_seating: true },
  { venue_id: 'v2', venue_name: 'Taman Impian Jayakarta', capacity: 500, address: 'Jl. Lodan Timur No.7, Jakarta Utara', city: 'Jakarta', has_reserved_seating: false },
  { venue_id: 'v3', venue_name: 'Bandung Hall Center', capacity: 800, address: 'Jl. Asia Afrika, Bandung', city: 'Bandung', has_reserved_seating: true },
  { venue_id: 'v4', venue_name: 'Surabaya Convention Hall', capacity: 1200, address: 'Jl. Pemuda No.31, Surabaya', city: 'Surabaya', has_reserved_seating: false },
  { venue_id: 'v5', venue_name: 'Bali Nusa Dua Theater', capacity: 600, address: 'BTDC Area, Nusa Dua, Bali', city: 'Bali', has_reserved_seating: true },
];

// ---- ARTISTS ----
// Feature 9 & 10 — diimplementasi oleh Member 1
export const artists = [
  { artist_id: 'a1', name: 'Fourtwnty', genre: 'Indie Folk' },
  { artist_id: 'a2', name: 'Hindia', genre: 'Indie Pop' },
  { artist_id: 'a3', name: 'Tulus', genre: 'Pop' },
  { artist_id: 'a4', name: 'Nadin Amizah', genre: 'Folk' },
  { artist_id: 'a5', name: 'Pamungkas', genre: 'Singer-Songwriter' },
  { artist_id: 'a6', name: 'Raisa', genre: 'R&B Pop' },
  { artist_id: 'a7', name: 'Isyana Sarasvati', genre: 'Pop' },
  { artist_id: 'a8', name: 'Yura Yunita', genre: 'Soul Pop' },
];

// ---- EVENTS ----
// TODO: Diimplementasi oleh partner (Feature 7 & 8)
export const events = [
  { event_id: 'e1', event_title: 'Konser Melodi Senja', event_datetime: '2024-05-15T19:00:00', venue_id: 'v1', organizer_id: 'org_001', description: 'Nikmati suasana senja dengan alunan musik indie yang menenangkan.' },
  { event_id: 'e2', event_title: 'Festival Seni Budaya', event_datetime: '2024-05-22T10:00:00', venue_id: 'v2', organizer_id: 'org_001', description: 'Festival seni budaya tahunan yang menampilkan berbagai pertunjukan.' },
  { event_id: 'e3', event_title: 'Malam Akustik Bandung', event_datetime: '2024-06-10T18:00:00', venue_id: 'v3', organizer_id: 'org_002', description: 'Malam akustik intim bersama musisi-musisi berbakat.' },
  { event_id: 'e4', event_title: 'Jazz Under The Stars', event_datetime: '2024-07-04T20:00:00', venue_id: 'v5', organizer_id: 'org_002', description: 'Jazz malam di bawah bintang Bali.' },
  { event_id: 'e5', event_title: 'Rock Legends Tour', event_datetime: '2024-08-15T20:00:00', venue_id: 'v4', organizer_id: 'org_001', description: 'Tur legenda rock yang epik.' },
  { event_id: 'e6', event_title: 'Indie Summer Fest', event_datetime: '2024-09-01T15:00:00', venue_id: 'v1', organizer_id: 'org_002', description: 'Festival indie terbesar musim panas.' },
];

// ---- EVENT ARTISTS ----
export const eventArtists = [
  { event_id: 'e1', artist_id: 'a1', role: 'Headliner' },
  { event_id: 'e1', artist_id: 'a2', role: 'Supporting' },
  { event_id: 'e1', artist_id: 'a3', role: 'Supporting' },
  { event_id: 'e1', artist_id: 'a4', role: 'Opening' },
  { event_id: 'e2', artist_id: 'a5', role: 'Headliner' },
  { event_id: 'e3', artist_id: 'a6', role: 'Headliner' },
  { event_id: 'e3', artist_id: 'a7', role: 'Supporting' },
  { event_id: 'e4', artist_id: 'a3', role: 'Headliner' },
  { event_id: 'e5', artist_id: 'a8', role: 'Headliner' },
  { event_id: 'e6', artist_id: 'a1', role: 'Headliner' },
  { event_id: 'e6', artist_id: 'a2', role: 'Supporting' },
  { event_id: 'e6', artist_id: 'a5', role: 'Supporting' },
];

// ---- TICKET CATEGORIES ----
// Feature 11 & 12 — diimplementasi oleh Member 1
export const ticketCategories = [
  { category_id: 'tc1', category_name: 'WVIP', quota: 50, price: 1500000, tevent_id: 'e1' },
  { category_id: 'tc2', category_name: 'VIP', quota: 150, price: 750000, tevent_id: 'e1' },
  { category_id: 'tc3', category_name: 'Category 1', quota: 300, price: 450000, tevent_id: 'e1' },
  { category_id: 'tc4', category_name: 'Category 2', quota: 500, price: 250000, tevent_id: 'e1' },
  { category_id: 'tc5', category_name: 'General Admission', quota: 500, price: 150000, tevent_id: 'e2' },
  { category_id: 'tc6', category_name: 'WVIP', quota: 30, price: 2000000, tevent_id: 'e3' },
  { category_id: 'tc7', category_name: 'VIP', quota: 100, price: 900000, tevent_id: 'e3' },
  { category_id: 'tc8', category_name: 'Regular', quota: 400, price: 350000, tevent_id: 'e3' },
  { category_id: 'tc9', category_name: 'Premium', quota: 200, price: 600000, tevent_id: 'e4' },
  { category_id: 'tc10', category_name: 'Regular', quota: 400, price: 300000, tevent_id: 'e4' },
  { category_id: 'tc11', category_name: 'VIP', quota: 100, price: 800000, tevent_id: 'e5' },
  { category_id: 'tc12', category_name: 'Regular', quota: 500, price: 200000, tevent_id: 'e5' },
  { category_id: 'tc13', category_name: 'Early Bird', quota: 200, price: 100000, tevent_id: 'e6' },
  { category_id: 'tc14', category_name: 'General', quota: 600, price: 175000, tevent_id: 'e6' },
];

// ---- SEATS ----
// TODO: Diimplementasi oleh partner (Feature 21 & 22)
export const seats = [
  { seat_id: 's1', section: 'WVIP', seat_number: '1', row_number: 'A', venue_id: 'v1' },
  { seat_id: 's2', section: 'WVIP', seat_number: '2', row_number: 'A', venue_id: 'v1' },
  { seat_id: 's3', section: 'VIP', seat_number: '1', row_number: 'B', venue_id: 'v1' },
  { seat_id: 's4', section: 'VIP', seat_number: '2', row_number: 'B', venue_id: 'v1' },
  { seat_id: 's5', section: 'VIP', seat_number: '3', row_number: 'B', venue_id: 'v1' },
];

// ---- ORDERS ----
// TODO: Diimplementasi oleh partner (Feature 13,14,15)
export const orders = [
  { order_id: 'ord_001', order_date: '2024-04-10T14:32:00', payment_status: 'Paid', total_amount: 1200000, customer_id: 'cust_001' },
  { order_id: 'ord_002', order_date: '2024-04-11T09:15:00', payment_status: 'Paid', total_amount: 150000, customer_id: 'cust_001' },
  { order_id: 'ord_003', order_date: '2024-04-12T18:44:00', payment_status: 'Pending', total_amount: 1500000, customer_id: 'cust_002' },
  { order_id: 'ord_004', order_date: '2024-04-13T11:00:00', payment_status: 'Cancelled', total_amount: 700000, customer_id: 'cust_002' },
];

// ---- TICKETS ----
// TODO: Diimplementasi oleh partner (Feature 18,19,20)
export const tickets = [
  { ticket_id: 'tkt_001', ticket_code: 'TTK-EVT001-VIP-001', tcategory_id: 'tc2', torder_id: 'ord_001' },
  { ticket_id: 'tkt_002', ticket_code: 'TTK-EVT001-VIP-002', tcategory_id: 'tc2', torder_id: 'ord_001' },
  { ticket_id: 'tkt_003', ticket_code: 'TTK-EVT002-GA-001', tcategory_id: 'tc5', torder_id: 'ord_002' },
];

// ---- PROMOTIONS ----
// TODO: Diimplementasi oleh partner (Feature 16 & 17)
export const promotions = [
  { promotion_id: 'promo_001', promo_code: 'TIKTAK20', discount_type: 'PERCENTAGE', discount_value: 20, start_date: '2024-01-01', end_date: '2024-12-31', usage_limit: 100, times_used: 45 },
  { promotion_id: 'promo_002', promo_code: 'HEMAT50K', discount_type: 'NOMINAL', discount_value: 50000, start_date: '2024-01-01', end_date: '2024-12-31', usage_limit: 50, times_used: 12 },
  { promotion_id: 'promo_003', promo_code: 'NEWUSER30', discount_type: 'PERCENTAGE', discount_value: 30, start_date: '2024-03-01', end_date: '2024-08-30', usage_limit: 200, times_used: 87 },
  { promotion_id: 'promo_004', promo_code: 'SUMMER15', discount_type: 'PERCENTAGE', discount_value: 15, start_date: '2024-06-01', end_date: '2024-08-31', usage_limit: 150, times_used: 3 },
  { promotion_id: 'promo_005', promo_code: 'BIRTHDAY75K', discount_type: 'NOMINAL', discount_value: 75000, start_date: '2024-01-01', end_date: '2024-12-31', usage_limit: 30, times_used: 8 },
  { promotion_id: 'promo_006', promo_code: 'EARLYBIRD25', discount_type: 'PERCENTAGE', discount_value: 25, start_date: '2024-04-01', end_date: '2024-06-30', usage_limit: 80, times_used: 80 },
];

// ---- HELPER FUNCTIONS ----
export const formatRupiah = (amount) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
};

export const getEventById = (id) => events.find(e => e.event_id === id);
export const getVenueById = (id) => venues.find(v => v.venue_id === id);
export const getArtistById = (id) => artists.find(a => a.artist_id === id);
export const getArtistsByEvent = (eventId) => eventArtists.filter(ea => ea.event_id === eventId).map(ea => ({ ...getArtistById(ea.artist_id), role: ea.role }));
export const getCategoriesByEvent = (eventId) => ticketCategories.filter(tc => tc.tevent_id === eventId);
