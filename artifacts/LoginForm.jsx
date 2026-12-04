import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from './AppContext'
import { catalogCategories } from './seed'

const emptyVendorProfile = {
  name: '',
  category: 'Decor',
  email: '',
  phone: '',
  place: '',
  password: '',
  confirmPassword: '',
}

export default function LoginForm() {
  const { users, update, registerCustomer, registerVendor, registerStaff, login, loginAdmin, loginStaff } = useApp()
  const navigate = useNavigate()
  const [selectedRole, setSelectedRole] = useState('')
  const [customerStep, setCustomerStep] = useState('email')
  const [customerEmail, setCustomerEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [generatedOtp, setGeneratedOtp] = useState('')
  const [customerProfile, setCustomerProfile] = useState({ name: '', phone: '', place: '' })
  const [credentials, setCredentials] = useState({ email: '', password: '' })
  const [adminCredentials, setAdminCredentials] = useState({ username: '', password: '' })
  const [staffCredentials, setStaffCredentials] = useState({ username: '', password: '' })
  const [vendorMode, setVendorMode] = useState('login')
  const [vendorProfile, setVendorProfile] = useState(emptyVendorProfile)
  const [staffMode, setStaffMode] = useState('login')
  const [staffProfile, setStaffProfile] = useState({ name: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')

  const selectRole = (role) => {
    setSelectedRole(role)
    setError('')
  }

  const backToRoles = () => {
    setSelectedRole('')
    setCustomerStep('email')
    setCustomerEmail('')
    setOtp('')
    setGeneratedOtp('')
    setCredentials({ email: '', password: '' })
    setAdminCredentials({ username: '', password: '' })
    setStaffCredentials({ username: '', password: '' })
    setVendorMode('login')
    setStaffMode('login')
    setError('')
  }

  const continueWithCustomerEmail = (event) => {
    event.preventDefault()
    setError('')

    const normalizedEmail = customerEmail.trim().toLowerCase()
    const existingUser = users.find((user) => user.email.toLowerCase() === normalizedEmail)
    if (existingUser && existingUser.role !== 'customer') {
      setError('This email belongs to another portal. Choose the matching role to sign in.')
      return
    }

    const code = String(window.crypto.getRandomValues(new Uint32Array(1))[0] % 10000).padStart(4, '0')
    setCustomerEmail(normalizedEmail)
    setGeneratedOtp(code)
    setOtp('')
    setCustomerStep('otp')
  }

  const verifyCustomerOtp = (event) => {
    event.preventDefault()
    setError('')
    if (otp !== generatedOtp) {
      setError('That OTP is not correct. Please check the demo code and try again.')
      return
    }

    const existingUser = users.find((user) => user.email.toLowerCase() === customerEmail)
    if (existingUser) {
      update({ currentUser: existingUser })
      navigate('/customer')
      return
    }
    setCustomerStep('profile')
  }

  const completeCustomerProfile = (event) => {
    event.preventDefault()
    setError('')
    try {
      registerCustomer({
        name: customerProfile.name.trim(),
        email: customerEmail,
        phone: customerProfile.phone.trim(),
        place: customerProfile.place.trim(),
      })
      navigate('/customer')
    } catch (registrationError) {
      setError(registrationError.message)
    }
  }

  const signInToRole = (event) => {
    event.preventDefault()
    setError('')
    try {
      const user = login(credentials.email, credentials.password, selectedRole)
      navigate('/' + user.role)
    } catch (loginError) {
      setError(loginError.message)
    }
  }

  const signInAsAdmin = (event) => {
    event.preventDefault()
    setError('')
    try {
      const user = loginAdmin(adminCredentials.username, adminCredentials.password)
      navigate('/' + user.role)
    } catch (loginError) {
      setError(loginError.message)
    }
  }

  const signInAsStaff = (event) => {
    event.preventDefault()
    setError('')
    try {
      const user = loginStaff(staffCredentials.username, staffCredentials.password)
      navigate('/' + user.role)
    } catch (loginError) {
      setError(loginError.message)
    }
  }

  const completeStaffRegistration = (event) => {
    event.preventDefault()
    setError('')
    if (!staffProfile.name.trim()) {
      setError('Enter your staff name.')
      return
    }
    if (staffProfile.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (staffProfile.password !== staffProfile.confirmPassword) {
      setError('The passwords do not match.')
      return
    }

    try {
      registerStaff({
        username: staffProfile.name.trim(),
        password: staffProfile.password,
      })
      navigate('/staff')
    } catch (registrationError) {
      setError(registrationError.message)
    }
  }

  const completeVendorRegistration = (event) => {
    event.preventDefault()
    setError('')
    if (vendorProfile.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (vendorProfile.password !== vendorProfile.confirmPassword) {
      setError('The passwords do not match.')
      return
    }

    try {
      registerVendor({
        name: vendorProfile.name.trim(),
        category: vendorProfile.category,
        email: vendorProfile.email.trim().toLowerCase(),
        phone: vendorProfile.phone.trim(),
        place: vendorProfile.place.trim(),
        password: vendorProfile.password,
      })
      navigate('/vendor')
    } catch (registrationError) {
      setError(registrationError.message)
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-rose-600 to-rose-900 p-16 text-white">
        <h1 className="text-4xl font-extrabold leading-tight">Plan beautiful weddings with confidence.</h1>
        <p className="mt-4 text-rose-100 max-w-md">
          Manage vendors, catalogs, bookings, budgets, ledgers, invoices, checklists, calendars and seating in one platform.
        </p>
      </div>
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {!selectedRole && (
            <section className="card">
              <h2 className="text-2xl font-bold text-slate-900">Choose your portal</h2>
              <p className="mt-1 text-sm text-slate-500">Select how you want to continue.</p>
              <div className="mt-6 grid gap-3">
                {[
                  { role: 'customer', label: 'Customer' },
                  { role: 'vendor', label: 'Vendor' },
                  { role: 'admin', label: 'Admin' },
                  { role: 'staff', label: 'Staff' },
                ].map(({ role, label }) => (
                  <button
                    type="button"
                    key={role}
                    onClick={() => selectRole(role)}
                    className="rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-rose-300 hover:bg-rose-50/50"
                  >
                    <span className="block font-semibold text-slate-900">{label}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {selectedRole === 'customer' && (
            <form
              onSubmit={customerStep === 'email' ? continueWithCustomerEmail : customerStep === 'otp' ? verifyCustomerOtp : completeCustomerProfile}
              className="card"
            >
              {customerStep === 'email' && (
                <>
                  <h2 className="text-2xl font-bold text-slate-900">Customer sign-in</h2>
                  <p className="mt-1 text-sm text-slate-500">Enter your email to continue with a one-time verification code.</p>
                  <div className="mt-6 space-y-4">
                    <div>
                      <label className="label" htmlFor="customer-email">Email</label>
                      <input
                        id="customer-email"
                        className="input"
                        type="email"
                        autoComplete="email"
                        value={customerEmail}
                        onChange={(event) => setCustomerEmail(event.target.value)}
                        required
                      />
                    </div>
                    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                    <button className="btn-primary w-full">Continue</button>
                  </div>
                </>
              )}

              {customerStep === 'otp' && (
                <>
                  <h2 className="text-2xl font-bold text-slate-900">Verify your email</h2>
                  <p className="mt-1 text-sm text-slate-500">Enter the 4-digit code to continue for {customerEmail}.</p>
                  <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                    Demo OTP: <strong className="tracking-widest">{generatedOtp}</strong>
                    <span className="mt-1 block text-xs">Demo only — this code is not sent by email.</span>
                  </p>
                  <div className="mt-5 space-y-4">
                    <div>
                      <label className="label" htmlFor="customer-otp">4-digit OTP</label>
                      <input
                        id="customer-otp"
                        className="input tracking-[0.4em]"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        pattern="[0-9]{4}"
                        maxLength={4}
                        value={otp}
                        onChange={(event) => setOtp(event.target.value.replace(/\D/g, '').slice(0, 4))}
                        required
                      />
                    </div>
                    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                    <button className="btn-primary w-full">Verify and continue</button>
                    <button type="button" className="w-full text-sm text-slate-500 hover:text-rose-700" onClick={() => { setCustomerStep('email'); setError('') }}>
                      Change email
                    </button>
                  </div>
                </>
              )}

              {customerStep === 'profile' && (
                <>
                  <h2 className="text-2xl font-bold text-slate-900">Your customer details</h2>
                  <p className="mt-1 text-sm text-slate-500">Add your details to finish setting up your account.</p>
                  <div className="mt-6 space-y-4">
                    <div>
                      <label className="label" htmlFor="customer-name">Customer name</label>
                      <input
                        id="customer-name"
                        className="input"
                        type="text"
                        autoComplete="name"
                        value={customerProfile.name}
                        onChange={(event) => setCustomerProfile({ ...customerProfile, name: event.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="label" htmlFor="customer-contact">Contact number</label>
                      <input
                        id="customer-contact"
                        className="input"
                        type="tel"
                        autoComplete="tel"
                        value={customerProfile.phone}
                        onChange={(event) => setCustomerProfile({ ...customerProfile, phone: event.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="label" htmlFor="customer-place">Place</label>
                      <input
                        id="customer-place"
                        className="input"
                        type="text"
                        autoComplete="address-level2"
                        value={customerProfile.place}
                        onChange={(event) => setCustomerProfile({ ...customerProfile, place: event.target.value })}
                        required
                      />
                    </div>
                    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                    <button className="btn-primary w-full">Finish and open dashboard</button>
                  </div>
                </>
              )}
              <button type="button" className="mt-4 w-full text-sm text-slate-500 hover:text-rose-700" onClick={backToRoles}>
                Back to portal selection
              </button>
            </form>
          )}

          {selectedRole === 'vendor' && (
            <section className="card">
              {vendorMode === 'login' ? (
                <>
                  <h2 className="text-2xl font-bold text-slate-900">Vendor sign-in</h2>
                  <p className="mt-1 text-sm text-slate-500">Sign in to manage your services and bookings.</p>
                  <form onSubmit={signInToRole} className="mt-6 space-y-4">
                    <div>
                      <label className="label" htmlFor="vendor-email">Vendor email</label>
                      <input id="vendor-email" className="input" type="email" autoComplete="username" value={credentials.email} onChange={(event) => setCredentials({ ...credentials, email: event.target.value })} required />
                    </div>
                    <div>
                      <label className="label" htmlFor="vendor-password">Password</label>
                      <input id="vendor-password" className="input" type="password" autoComplete="current-password" value={credentials.password} onChange={(event) => setCredentials({ ...credentials, password: event.target.value })} required />
                    </div>
                    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                    <button className="btn-primary w-full">Sign in as Vendor</button>
                  </form>
                  <button type="button" className="mt-4 w-full text-sm font-semibold text-slate-600 hover:text-rose-700" onClick={() => { setVendorMode('register'); setCredentials({ email: '', password: '' }); setError('') }}>
                    Register a new vendor
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-slate-900">Vendor registration</h2>
                  <p className="mt-1 text-sm text-slate-500">Create your vendor profile and sign in to the vendor portal.</p>
                  <form onSubmit={completeVendorRegistration} className="mt-6 space-y-4">
                    <div>
                      <label className="label" htmlFor="vendor-name">Business name</label>
                      <input id="vendor-name" className="input" type="text" autoComplete="organization" value={vendorProfile.name} onChange={(event) => setVendorProfile({ ...vendorProfile, name: event.target.value })} required />
                    </div>
                    <div>
                      <label className="label" htmlFor="vendor-category">Service category</label>
                      <select id="vendor-category" className="input" value={vendorProfile.category} onChange={(event) => setVendorProfile({ ...vendorProfile, category: event.target.value })}>
                        {catalogCategories.map((category) => <option key={category} value={category}>{category}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="label" htmlFor="vendor-register-email">Email</label>
                      <input id="vendor-register-email" className="input" type="email" autoComplete="email" value={vendorProfile.email} onChange={(event) => setVendorProfile({ ...vendorProfile, email: event.target.value })} required />
                    </div>
                    <div>
                      <label className="label" htmlFor="vendor-phone">Contact number</label>
                      <input id="vendor-phone" className="input" type="tel" autoComplete="tel" value={vendorProfile.phone} onChange={(event) => setVendorProfile({ ...vendorProfile, phone: event.target.value })} required />
                    </div>
                    <div>
                      <label className="label" htmlFor="vendor-place">Place</label>
                      <input id="vendor-place" className="input" type="text" autoComplete="address-level2" value={vendorProfile.place} onChange={(event) => setVendorProfile({ ...vendorProfile, place: event.target.value })} required />
                    </div>
                    <div>
                      <label className="label" htmlFor="vendor-register-password">Password</label>
                      <input id="vendor-register-password" className="input" type="password" autoComplete="new-password" value={vendorProfile.password} onChange={(event) => setVendorProfile({ ...vendorProfile, password: event.target.value })} required />
                    </div>
                    <div>
                      <label className="label" htmlFor="vendor-confirm-password">Confirm password</label>
                      <input id="vendor-confirm-password" className="input" type="password" autoComplete="new-password" value={vendorProfile.confirmPassword} onChange={(event) => setVendorProfile({ ...vendorProfile, confirmPassword: event.target.value })} required />
                    </div>
                    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                    <button className="btn-primary w-full">Create vendor account</button>
                  </form>
                  <button type="button" className="mt-4 w-full text-sm text-slate-500 hover:text-rose-700" onClick={() => { setVendorMode('login'); setError('') }}>
                    Back to vendor sign-in
                  </button>
                </>
              )}
              <button type="button" className="mt-4 w-full text-sm text-slate-500 hover:text-rose-700" onClick={backToRoles}>
                Back to portal selection
              </button>
            </section>
          )}

          {selectedRole === 'admin' && (
            <section className="card">
              <h2 className="text-2xl font-bold text-slate-900">Admin sign-in</h2>
              <p className="mt-1 text-sm text-slate-500">Sign in with an authorized admin account.</p>
              <form onSubmit={signInAsAdmin} className="mt-6 space-y-4">
                <div>
                  <label className="label" htmlFor="admin-username">Username</label>
                  <input id="admin-username" className="input" type="text" autoComplete="username" value={adminCredentials.username} onChange={(event) => setAdminCredentials({ ...adminCredentials, username: event.target.value })} required />
                </div>
                <div>
                  <label className="label" htmlFor="admin-password">Password</label>
                  <input id="admin-password" className="input" type="password" autoComplete="current-password" value={adminCredentials.password} onChange={(event) => setAdminCredentials({ ...adminCredentials, password: event.target.value })} required />
                </div>
                {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                <button className="btn-primary w-full">Sign in as Admin</button>
              </form>
              <button type="button" className="mt-4 w-full text-sm text-slate-500 hover:text-rose-700" onClick={backToRoles}>
                Back to portal selection
              </button>
            </section>
          )}

          {selectedRole === 'staff' && (
            <section className="card">
              {staffMode === 'login' ? (
                <>
                  <h2 className="text-2xl font-bold text-slate-900">Staff sign-in</h2>
                  <p className="mt-1 text-sm text-slate-500">Sign in with your registered staff name and password.</p>
                  <form onSubmit={signInAsStaff} className="mt-6 space-y-4">
                    <div>
                      <label className="label" htmlFor="staff-username">Staff name</label>
                      <input id="staff-username" className="input" type="text" autoComplete="username" value={staffCredentials.username} onChange={(event) => setStaffCredentials({ ...staffCredentials, username: event.target.value })} required />
                    </div>
                    <div>
                      <label className="label" htmlFor="staff-password">Password</label>
                      <input id="staff-password" className="input" type="password" autoComplete="current-password" value={staffCredentials.password} onChange={(event) => setStaffCredentials({ ...staffCredentials, password: event.target.value })} required />
                    </div>
                    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                    <button className="btn-primary w-full">Sign in as Staff</button>
                  </form>
                  <button type="button" className="mt-4 w-full text-sm font-semibold text-slate-600 hover:text-rose-700" onClick={() => { setStaffMode('register'); setStaffCredentials({ username: '', password: '' }); setError('') }}>
                    Register new staff
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-slate-900">Staff registration</h2>
                  <p className="mt-1 text-sm text-slate-500">Create a staff account to open your staff dashboard.</p>
                  <form onSubmit={completeStaffRegistration} className="mt-6 space-y-4">
                    <div>
                      <label className="label" htmlFor="staff-name">Staff name</label>
                      <input id="staff-name" className="input" type="text" autoComplete="name" value={staffProfile.name} onChange={(event) => setStaffProfile({ ...staffProfile, name: event.target.value })} required />
                    </div>
                    <div>
                      <label className="label" htmlFor="staff-register-password">Password</label>
                      <input id="staff-register-password" className="input" type="password" autoComplete="new-password" value={staffProfile.password} onChange={(event) => setStaffProfile({ ...staffProfile, password: event.target.value })} required />
                    </div>
                    <div>
                      <label className="label" htmlFor="staff-confirm-password">Confirm password</label>
                      <input id="staff-confirm-password" className="input" type="password" autoComplete="new-password" value={staffProfile.confirmPassword} onChange={(event) => setStaffProfile({ ...staffProfile, confirmPassword: event.target.value })} required />
                    </div>
                    {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                    <button className="btn-primary w-full">Create staff account</button>
                  </form>
                  <button type="button" className="mt-4 w-full text-sm text-slate-500 hover:text-rose-700" onClick={() => { setStaffMode('login'); setError('') }}>
                    Back to staff sign-in
                  </button>
                </>
              )}
              <button type="button" className="mt-4 w-full text-sm text-slate-500 hover:text-rose-700" onClick={backToRoles}>
                Back to portal selection
              </button>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
