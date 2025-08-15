
import { create } from 'zustand'

const persist = (key, value) => localStorage.setItem(key, JSON.stringify(value))
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback }
  catch { return fallback }
}

export const useStore = create((set, get) => ({
  user: read('pd_user', null),
  users: read('pd_users', []), // {email, password, role, displayName}
  products: read('pd_products', []), // {id, pharmacyId, name, price, stock, description}
  pharmacies: read('pd_pharmacies', []), // {id, name, address}
  cart: read('pd_cart', []),
  orders: read('pd_orders', []), // {id, userId, items:[{productId, qty, price}], status}
  login: (email, password) => {
    const u = get().users.find(u=>u.email===email && u.password===password)
    if(!u) throw new Error('Invalid credentials')
    set({ user: u })
    persist('pd_user', u)
    return u
  },
  register: (payload) => {
    const exists = get().users.some(u=>u.email===payload.email)
    if(exists) throw new Error('Email already registered')
    const users = [...get().users, payload]
    set({ users })
    persist('pd_users', users)
    set({ user: payload })
    persist('pd_user', payload)
    if(payload.role==='pharmacy'){
      const id = crypto.randomUUID()
      const pharmacies = [...get().pharmacies, { id, name: payload.displayName || 'Pharmacy', address: payload.address || '' }]
      set({ pharmacies })
      persist('pd_pharmacies', pharmacies)
    }
  },
  logout: () => { set({ user: null }); persist('pd_user', null) },
  addProduct: (prod) => {
    const withId = { id: crypto.randomUUID(), ...prod }
    const products = [withId, ...get().products]
    set({ products })
    persist('pd_products', products)
  },
  updateProduct: (id, patch) => {
    const products = get().products.map(p=>p.id===id?{...p,...patch}:p)
    set({ products }); persist('pd_products', products)
  },
  removeProduct: (id) => {
    const products = get().products.filter(p=>p.id!==id)
    set({ products }); persist('pd_products', products)
  },
  addToCart: (product, qty=1) => {
    const cart = [...get().cart]
    const idx = cart.findIndex(c=>c.product.id===product.id)
    if(idx>-1){ cart[idx].qty += qty } else { cart.push({product, qty}) }
    set({ cart }); persist('pd_cart', cart)
  },
  changeQty: (productId, qty) => {
    const cart = get().cart.map(c=>c.product.id===productId ? {...c, qty} : c)
    set({ cart }); persist('pd_cart', cart)
  },
  removeFromCart: (productId)=>{
    const cart = get().cart.filter(c=>c.product.id!==productId)
    set({ cart }); persist('pd_cart', cart)
  },
  clearCart: ()=>{ set({ cart: [] }); persist('pd_cart', []) },
  checkout: () => {
    const user = get().user
    const cart = get().cart
    if(!user) throw new Error('Login required')
    if(cart.length===0) throw new Error('Cart is empty')
    const order = {
      id: crypto.randomUUID(),
      userId: user.email,
      items: cart.map(c=>({ productId: c.product.id, qty: c.qty, price: c.product.price })),
      createdAt: new Date().toISOString(),
      status: 'PLACED'
    }
    const orders = [order, ...get().orders]
    set({ orders })
    persist('pd_orders', orders)
    get().clearCart()
    return order
  }
}))
