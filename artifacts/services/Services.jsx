import axios from 'axios'

/*
  ONE file for every Spring Boot call of the Wedding Event Manager app.
  Place it at: src/service/service.jsx
  Backend: http://localhost:9292  (Vite proxy '/api' -> http://localhost:9292)
  Without proxy, set in .env:  VITE_API_BASE_URL=http://localhost:9292/api

  Function names are the same as in AppContext (login, addBooking, toggleTask ...),
  so you can import them directly:  import { addBooking, getBookings } from '../service/service'
*/
const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
    headers: { 'Content-Type': 'application/json' },
    timeout: 15000,
})

// Failed calls throw Error(message) with the Spring Boot message -> use `catch (e) { setError(e.message) }`
api.interceptors.response.use(
    (res) => res,
    (error) => {
        const message =
            error.response?.data?.message ||
            (error.code === 'ECONNABORTED' ? 'The server took too long to respond' : null) ||
            (error.request ? 'Cannot reach the server. Please check that the backend is running.' : error.message)
        const err = new Error(message)
        err.status = error.response?.status
        return Promise.reject(err)
    },
)

const get = (url, params) => api.get(url, { params }).then((r) => r.data)
const post = (url, body) => api.post(url, body).then((r) => r.data)
const put = (url, body) => api.put(url, body).then((r) => r.data)
const patch = (url, body) => api.patch(url, body).then((r) => r.data)
const del = (url) => api.delete(url).then((r) => r.data)
const only = (key, value) => (value ? { [key]: value } : undefined)

/* ============ AUTH ============ */
export const login = (email, password, role) => post('/auth/login', { email, password, role })
export const loginAdmin = (username, password) => post('/auth/login/admin', { username, password })
export const loginStaff = (username, password) => post('/auth/login/staff', { username, password })
export const lookupEmail = (email) => get('/auth/lookup', { email }) // 404 when the email is new
export const loginCustomer = (email) => post('/auth/login/customer', { email }) // after OTP verified
export const registerCustomer = (details) => post('/auth/register/customer', details)
export const registerVendor = (details) => post('/auth/register/vendor', details)
export const registerStaff = (details) => post('/auth/register/staff', details)

/* ============ USERS ============ */
export const getUsers = () => get('/users')
export const addUser = (user) => post('/users', user)
export const updateUser = (id, patchData) => patch(`/users/${id}`, patchData)
export const deleteUser = (id) => del(`/users/${id}`)

/* ============ VENDORS ============ */
export const getVendors = () => get('/vendors')
export const addVendor = (vendor) => post('/vendors', vendor)
export const updateVendor = (id, patchData) => patch(`/vendors/${id}`, patchData)
export const deleteVendor = (id) => del(`/vendors/${id}`)

/* ============ SERVICES (catalog) ============ */
export const getServices = (vendorId, category) => get('/services', { vendorId, category })
export const addService = (service) => post('/services', service)
export const updateService = (id, patchData) => patch(`/services/${id}`, patchData)
export const deleteService = (id) => del(`/services/${id}`)
export const getCatalogCart = (customerId) => get(`/catalog-cart/${customerId}`)
export const saveCatalogCart = (customerId, cart) => put(`/catalog-cart/${customerId}`, cart)

/* ============ BOOKINGS ============ */
export const getBookings = (customerId) => get('/bookings', only('customerId', customerId))
export const addBooking = (booking) => post('/bookings', booking)
export const updateBooking = (id, patchData) => patch(`/bookings/${id}`, patchData) // e.g. { status: 'Confirmed' }
export const deleteBooking = (id) => del(`/bookings/${id}`)

/* ============ PAYMENTS ============ */
export const getPayments = (bookingId) => get('/payments', only('bookingId', bookingId))
export const addPayment = (payment) => post('/payments', payment)
export const deletePayment = (id) => del(`/payments/${id}`)

/* ============ CHECKLIST TASKS ============ */
export const getTasks = (bookingId) => get('/tasks', only('bookingId', bookingId))
export const addTask = (task) => post('/tasks', task)
export const toggleTask = (id) => patch(`/tasks/${id}/toggle`)
export const deleteTask = (id) => del(`/tasks/${id}`)

/* ============ SEATING ============ */
export const getTables = (bookingId) => get('/tables', only('bookingId', bookingId))
export const addTable = (table) => post('/tables', table)
export const deleteTable = (id) => del(`/tables/${id}`)
export const getGuests = (bookingId) => get('/guests', only('bookingId', bookingId))
export const addGuest = (guest) => post('/guests', guest)
export const assignGuest = (guestId, tableId) => patch(`/guests/${guestId}/assign`, { tableId })
export const deleteGuest = (id) => del(`/guests/${id}`)

/* ============ LOAD EVERYTHING (use once in AppContext) ============ */
export const loadAll = async () => {
    const [users, vendors, services, bookings, payments, tasks, tables, guests] = await Promise.all([
        getUsers(), getVendors(), getServices(), getBookings(), getPayments(), getTasks(), getTables(), getGuests(),
    ])
    return { users, vendors, services, bookings, payments, tasks, tables, guests }
}

export default api
