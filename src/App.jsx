import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  ShoppingBag,
  ShoppingCart,
  ListChecks,
  User2,
  MapPin,
  Timer,
  SlidersHorizontal,
  Search,
  Plus,
  Pill,
  Stethoscope,
  ShieldAlert,
  FlaskConical,
  Milk,
  HeartPulse,
  MessageSquare,
  Trash2,
  X,
  Upload,
  Package,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

const FontLinks = () => (
  <>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
  </>
);

const ToastCtx = createContext(null);
function useToast() {
  const ctx = useContext(ToastCtx);
  return ctx || { toast: ({ title, description }) => alert([title, description].filter(Boolean).join("\n")) };
}
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  function toast(t) {
    const id = crypto?.randomUUID?.() || String(Math.random());
    setToasts((prev) => [...prev, { id, ...t }]);
    setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 3000);
  }
  return (
    <ToastCtx.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] space-y-2">
        {toasts.map((t) => (
          <div key={t.id} role="status" aria-live="polite" className={`min-w-[220px] max-w-[360px] rounded-2xl border px-3 py-2 shadow-lg bg-white text-black ${t.variant === "destructive" ? "border-red-600" : "border-black/15"}`}>
            <div className="flex items-start gap-2">
              {t.variant === "destructive" ? <AlertTriangle className="w-4 h-4 mt-0.5" /> : <CheckCircle className="w-4 h-4 mt-0.5" />}
              <div>
                {t.title && <div className="font-semibold leading-none">{t.title}</div>}
                {t.description && <div className="text-sm text-black/70 mt-0.5 whitespace-pre-wrap">{t.description}</div>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

const seedVendors = [
  { id: "v1", name: "HealthPlus Pharmacy", email: "healthplus@example.com", phone: "+234-800-000-1111", address: "Plot 1, Health St, Abuja", bio: "Community pharmacy with licensed pharmacists on duty." },
  { id: "v2", name: "Medico Rx", email: "medico@example.com", phone: "+234-800-222-3333", address: "No. 5, Market Rd, Lagos", bio: "Affordable generics, swift home delivery." },
];
const seedProducts = [
  { id: "p1", name: "ASPIRIN - EXTRA STRENGTH", description: "Analgesic for pain relief. Use as directed.", price: 1200, stock: 50, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=60", vendorId: "v1" },
  { id: "p2", name: "PARACETAMOL-FILM-COATED", description: "Gentle on stomach. 500mg tablets.", price: 800, stock: 32, image: "https://images.unsplash.com/photo-1573883429743-85b58f3f8e16?w=800&auto=format&fit=crop&q=60", vendorId: "v2" },
  { id: "p3", name: "ASPIRIN - EXTRA STRENGTH", description: "Extra strength 100 tablets.", price: 1200, stock: 18, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=60", vendorId: "v1" },
  { id: "p4", name: "PARACETAMOL-FILM-COATED", description: "Coated for easier swallowing.", price: 800, stock: 64, image: "https://images.unsplash.com/photo-1573883429743-85b58f3f8e16?w=800&auto=format&fit=crop&q=60", vendorId: "v2" },
];

const NGN = (n) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(n ?? 0);
const csvToObjects = (text) => {
  const [header, ...rows] = text.trim().split(/\r?\n/);
  const headers = header.split(",").map((h) => h.trim());
  return rows.filter(Boolean).map((row, idx) => {
    const cells = row.split(",").map((c) => c.trim());
    const obj = {}; headers.forEach((h, i) => (obj[h] = cells[i] ?? ""));
    obj.__row = idx + 2; return obj;
  });
};
const xmlToObjects = (text) => {
  const doc = new DOMParser().parseFromString(text, "application/xml");
  return Array.from(doc.querySelectorAll("item")).map((el, idx) => ({
    name: el.querySelector("name")?.textContent?.trim() || "",
    description: el.querySelector("description")?.textContent?.trim() || "",
    price: el.querySelector("price")?.textContent?.trim() || "",
    stock: el.querySelector("stock")?.textContent?.trim() || "",
    image: el.querySelector("image")?.textContent?.trim() || "",
    vendor: el.querySelector("vendor")?.textContent?.trim() || "",
    __row: idx + 1,
  }));
};

const Display = ({ children, className = "" }) => (
  <div className={`tracking-tight leading-none ${className}`} style={{ fontFamily: '"Bebas Neue", system-ui, sans-serif' }}>{children}</div>
);
const Surface = ({ children, className = "" }) => (
  <div className={`rounded-[1.75rem] bg-white shadow-[inset_0_0_0_1px_rgba(0,0,0,0.1)] ${className}`}>{children}</div>
);
const Field = ({ label, type = "text", placeholder, as = "input", value, onChange }) => {
  const Cmp = as; return (
    <label className="block">
      {label && <div className="text-[13px] font-semibold tracking-wider text-black/70 mb-2">{label}</div>}
      <div className="rounded-[22px] border border-black px-4 py-3"><Cmp type={type} placeholder={placeholder} value={value} onChange={onChange} className="w-full outline-none placeholder:font-semibold placeholder:text-black/30" /></div>
    </label>
  );
};
const SearchBar = ({ value, onChange, onFilter }) => (
  <Surface className="flex items-center gap-3 px-4 h-[60px]">
    <Search className="w-5 h-5 text-black/50" />
    <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="SEARCH PRODUCTS, DRUGS AND MORE..." className="placeholder:tracking-wide placeholder:text-black/30 text-[15px] flex-1 outline-none" />
    <button onClick={onFilter} className="p-2" aria-label="Filters"><SlidersHorizontal className="w-5 h-5" /></button>
  </Surface>
);

const CategoryPill = ({ icon: Icon, label }) => (
  <button className="min-w-[112px] aspect-[1.35/1] rounded-2xl bg-black/5 border border-black/10 flex flex-col items-center justify-center gap-2 px-3">
    <Icon className="w-9 h-9" />
    <div className="text-[11px] text-black font-semibold text-center leading-tight whitespace-pre">{label}</div>
  </button>
);

function ProductCard({ p, vendor, onAdd, onOpen, onOpenVendor }) {
  return (
    <Surface className="p-4">
      <button onClick={() => onOpen?.(p)} className="aspect-square w-full rounded-2xl bg-black/5 flex items-center justify-center overflow-hidden">
        <img src={p.image} alt={p.name} className="w-full h-full object-contain" loading="lazy" />
      </button>
      <div className="mt-3">
        <button onClick={() => onOpen?.(p)} className="text-left">
          <Display className="text-[20px] sm:text-[22px]">{p.name}</Display>
        </button>
        <div className="text-black/60 -mt-1">{NGN(p.price)}</div>
      </div>
      <div className="mt-2 flex justify-between items-center">
        <button onClick={() => onOpenVendor?.(vendor)} className="text-xs underline truncate max-w-[70%]">{vendor?.name}</button>
        <button onClick={() => onAdd?.(p)} className="w-10 h-10 grid place-content-center rounded-2xl border border-black text-black"><Plus className="w-5 h-5" /></button>
      </div>
    </Surface>
  );
}

const Screen = ({ children, className = "" }) => (
  <div className={`pb-[calc(92px+env(safe-area-inset-bottom))] pt-5 px-5 mx-auto w-full max-w-[560px] ${className}`}>{children}</div>
);

const BottomNav = ({ current, setCurrent, cartCount, showDashboard }) => {
  const Item = ({ id, icon: Icon, label }) => (
    <button onClick={() => setCurrent(id)} className={`flex flex-col items-center justify-center gap-1 w-full py-2 ${current === id ? "text-black" : "text-black/60"}`}>
      <Icon className="w-6 h-6" />
      <span className="text-[11px] font-semibold">{label}</span>
    </button>
  );
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 pointer-events-none">
      <div className="mx-auto w-full max-w-[560px] px-3 pb-[max(12px,env(safe-area-inset-bottom))] pointer-events-auto">
        <div className="rounded-[28px] border border-black/10 bg-white/95 backdrop-blur px-1 pt-1 pb-2 shadow-xl">
          <div className="grid grid-cols-5 items-center gap-1">
            <Item id="home" icon={Home} label="Home" />
            <Item id="products" icon={ShoppingBag} label="Products" />
            <div className="relative w-full">
              <Item id="cart" icon={ShoppingCart} label="Cart" />
              {cartCount > 0 && (
                <span className="absolute left-1/2 -translate-x-1/2 -top-1 bg-black text-white text-[10px] leading-none px-1.5 py-0.5 rounded-full">{cartCount}</span>
              )}
            </div>
            <Item id="messages" icon={ListChecks} label="Messages" />
            {showDashboard ? <Item id="dashboard" icon={User2} label="Dashboard" /> : <Item id="profile" icon={User2} label="Profile" />}
          </div>
        </div>
      </div>
    </div>
  );
};

const categories = [
  { key: "rx", label: "PRESCRIPTION\nDRUGS", icon: Pill },
  { key: "otc", label: "OVER-THE-\nCOUNTER", icon: FlaskConical },
  { key: "controlled", label: "CONTROLLED\nSUBSTANCES", icon: ShieldAlert },
  { key: "therapeutic", label: "THERAPEUTIC", icon: Stethoscope },
  { key: "syrup", label: "SYRUP", icon: Milk },
  { key: "target", label: "TARGET\nSYSTEM", icon: HeartPulse },
];

function HomeScreen({ products, vendors, onAdd, openProduct, openVendor, go }) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase())), [q, products]);
  const prefersReduced = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Screen>
      <FontLinks />
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[12px] font-semibold tracking-wider text-black/70">LOCATION ▾</div>
          <div className="flex items-center gap-1 mt-1"><MapPin className="w-4 h-4" /><Display className="text-[22px]">Kuje, Abuja</Display></div>
        </div>
        <div className="flex items-center gap-2"><Display className="text-[20px]">35 MINS</Display><Timer className="w-6 h-6" /></div>
      </div>
      <div className="mt-6"><SearchBar value={q} onChange={setQ} onFilter={() => {}} /></div>
      <div className="mt-8">
        <Display className="text-[28px]">SHOP BY CATEGORY</Display>
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
          {categories.map((c) => (<CategoryPill key={c.key} icon={c.icon} label={c.label} />))}
        </div>
      </div>
      <div className="mt-8 flex items-baseline justify-between">
        <Display className="text-[28px]">NEW ARRIVALS</Display>
        <button className="underline underline-offset-4 font-semibold text-sm" onClick={() => go("products")}>VIEW ALL</button>
      </div>
      <motion.div initial={prefersReduced ? false : { opacity: 0, y: 10 }} animate={prefersReduced ? false : { opacity: 1, y: 0 }} className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} p={p} vendor={vendors.find(v=>v.id===p.vendorId)} onAdd={onAdd} onOpen={(x)=>openProduct(x)} onOpenVendor={(v)=>openVendor(v)} />
        ))}
      </motion.div>
    </Screen>
  );
}

function ProductsScreen({ products, vendors, onAdd, openProduct, openVendor }) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => products.filter((p) => [p.name].join(" ").toLowerCase().includes(q.toLowerCase())), [q, products]);
  const vendorMatches = useMemo(() => vendors.filter((v)=>v.name.toLowerCase().includes(q.toLowerCase()) && q.trim().length>0), [q, vendors]);
  return (
    <Screen>
      <FontLinks />
      <div className="flex items-center justify-between mb-4"><Display className="text-[28px]">PRODUCTS</Display></div>
      <div className="mb-4"><SearchBar value={q} onChange={setQ} onFilter={() => {}} /></div>
      {vendorMatches.length>0 && (
        <div className="mb-3">
          <Display className="text-[22px]">PHARMACIES</Display>
          <div className="mt-2 flex flex-wrap gap-2">
            {vendorMatches.map(v => (
              <button key={v.id} onClick={()=>openVendor(v)} className="px-3 h-9 rounded-2xl border font-semibold text-sm">{v.name}</button>
            ))}
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} p={p} vendor={vendors.find(v=>v.id===p.vendorId)} onAdd={onAdd} onOpen={(x)=>openProduct(x)} onOpenVendor={(v)=>openVendor(v)} />
        ))}
      </div>
    </Screen>
  );
}

function ProductDetailsScreen({ productId, products, vendors, onAdd, openVendor }) {
  const p = products.find((x) => x.id === productId);
  const v = vendors.find((x) => x.id === p?.vendorId);
  if (!p) return (
    <Screen>
      <FontLinks />
      <Display className="text-[28px]">PRODUCT</Display>
      <p className="mt-2 text-black/60">Product not found.</p>
    </Screen>
  );
  return (
    <Screen>
      <FontLinks />
      <Display className="text-[28px]">{p.name}</Display>
      <div className="mt-3 grid gap-4">
        <Surface className="p-4">
          <div className="aspect-[4/3] rounded-2xl bg-black/5 flex items-center justify-center overflow-hidden">
            <img src={p.image} alt={p.name} className="w-full h-full object-contain" />
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <div className="text-black/80 text-lg font-semibold">{NGN(p.price)}</div>
              <div className="text-sm text-black/60">Stock: {p.stock}</div>
            </div>
            <button onClick={()=>onAdd(p)} className="h-11 px-4 rounded-2xl bg-black text-white uppercase text-sm"><Plus className="inline w-4 h-4 mr-2"/>Add to cart</button>
          </div>
        </Surface>
        <Surface className="p-4">
          <Display className="text-[22px]">DETAILS</Display>
          <p className="mt-2 text-sm leading-relaxed">{p.description || "No description provided."}</p>
        </Surface>
        <Surface className="p-4">
          <Display className="text-[22px]">PHARMACY</Display>
          <div className="mt-2 flex items-center justify-between">
            <button onClick={()=>openVendor(v)} className="underline font-semibold text-left">{v?.name || "Unknown"}</button>
            <button onClick={()=>openVendor(v)} className="h-10 px-3 rounded-2xl border">View profile</button>
          </div>
        </Surface>
      </div>
    </Screen>
  );
}

function VendorProfileScreen({ vendorId, vendors, products, onAdd, onMessage }) {
  const v = vendors.find((x) => x.id === vendorId);
  const items = products.filter((p) => p.vendorId === vendorId);
  if (!v) return (
    <Screen>
      <FontLinks />
      <Display className="text-[28px]">PHARMACY</Display>
      <p className="mt-2 text-black/60">Pharmacy not found.</p>
    </Screen>
  );
  return (
    <Screen>
      <FontLinks />
      <Display className="text-[28px]">{v.name}</Display>
      <Surface className="p-4 mt-2">
        <p className="text-sm">{v.bio}</p>
        <p className="text-sm mt-1">Address: <span className="font-mono">{v.address || "—"}</span></p>
        <p className="text-sm">Email: <span className="font-mono">{v.email}</span></p>
        <p className="text-sm">Phone: <span className="font-mono">{v.phone}</span></p>
        <div className="mt-3 flex gap-2">
          <button onClick={()=>onMessage(v)} className="h-11 px-4 rounded-2xl bg-black text-white uppercase text-sm"><MessageSquare className="inline w-4 h-4 mr-2"/>Message pharmacist</button>
        </div>
      </Surface>
      <div className="mt-6">
        <Display className="text-[22px]">PRODUCTS</Display>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((p)=>(
            <Surface key={p.id} className="p-4">
              <div className="aspect-square rounded-2xl bg-black/5 overflow-hidden flex items-center justify-center">
                <img src={p.image} alt={p.name} className="w-full h-full object-contain" />
              </div>
              <div className="mt-3"><Display className="text-[20px]">{p.name}</Display><div className="text-black/60 -mt-1">{NGN(p.price)}</div></div>
              <div className="mt-2 flex justify-end"><button onClick={()=>onAdd(p)} className="h-10 px-3 rounded-2xl border"><Plus className="w-4 h-4"/></button></div>
            </Surface>
          ))}
          {items.length===0 && <p className="text-sm text-black/60">No products yet.</p>}
        </div>
      </div>
    </Screen>
  );
}

function MessagesScreen({ user, threads, onSend }) {
  const [text, setText] = useState("");
  const [active, setActive] = useState(threads[0]?.id ?? null);
  const activeThread = threads.find((t) => t.id === active);
  return (
    <Screen className="grid md:grid-cols-[240px_1fr] gap-3 sm:gap-4">
      <FontLinks />
      <Surface>
        <div className="p-4">
          <Display className="text-[22px]">CONVERSATIONS</Display>
          <div className="mt-3 grid gap-2">
            {threads.length === 0 && <p className="text-sm text-black/60">No messages yet.</p>}
            {threads.map((t) => (
              <button key={t.id} onClick={() => setActive(t.id)} className={`w-full text-left px-3 py-2 rounded-2xl border ${t.id === active ? "bg-black text-white" : "bg-white text-black"}`}>
                <div className="flex items-center justify-between"><span className="truncate font-medium">{t.with.name}</span><ListChecks className="w-4 h-4" /></div>
              </button>
            ))}
          </div>
        </div>
      </Surface>
      <Surface>
        <div className="p-4">
          <Display className="text-[22px]">{activeThread ? activeThread.with.name : "NO THREAD SELECTED"}</Display>
          {activeThread ? (
            <div className="grid gap-3 mt-3">
              <div className="h-[45vh] md:h-64 overflow-y-auto bg-black text-white p-3 rounded-xl border border-white/10">
                {activeThread.messages.map((m, i) => (
                  <div key={i} className={`max-w-[85%] my-1 ${m.senderId === user?.id ? "ml-auto text-right" : "mr-auto"}`}>
                    <div className={`px-3 py-2 rounded-2xl inline-block ${m.senderId === user?.id ? "bg-white text-black" : "bg-white/10 text-white"}`}>
                      <p className="text-sm whitespace-pre-wrap">{m.text}</p>
                      <p className="text-[10px] opacity-60 mt-1">{new Date(m.ts).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message…" className="flex-1 h-11 rounded-2xl border px-3" />
                <button onClick={() => { if (!text) return; onSend(activeThread.id, text); setText(""); }} className="h-11 px-4 rounded-2xl bg-black text-white uppercase text-sm"><MessageSquare className="inline w-4 h-4 mr-2" />Send</button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-black/60 mt-2">Select a conversation.</p>
          )}
        </div>
      </Surface>
    </Screen>
  );
}

function DashboardScreen({ vendors, products, user, onAddProduct, onRemoveProduct }) {
  const [form, setForm] = useState({ name: "", description: "", price: "", stock: "", image: "", vendorId: vendors[0]?.id ?? "" });
  const fileRef = useRef(null);
  const { toast } = useToast();
  function handleImageFile(file) { const r = new FileReader(); r.onload = () => setForm((f) => ({ ...f, image: r.result })); r.readAsDataURL(file); }
  function submit() {
    const price = Number(form.price); const stock = Number(form.stock);
    if (!form.name || !form.vendorId || Number.isNaN(price) || Number.isNaN(stock)) return;
    onAddProduct({ id: crypto.randomUUID(), name: form.name, description: form.description, price, stock, image: form.image, vendorId: form.vendorId });
    setForm({ name: "", description: "", price: "", stock: "", image: "", vendorId: vendors[0]?.id ?? "" });
    toast({ title: "Product added", description: "Your item is now live." });
  }
  async function handleBulk(file) {
    const text = await file.text(); let rows = [];
    if (file.name.toLowerCase().endsWith(".csv")) rows = csvToObjects(text); else if (file.name.toLowerCase().endsWith(".xml")) rows = xmlToObjects(text); else return;
    let added = 0; for (const r of rows) {
      const name = r.name || r.Name; const description = r.description || r.Description || ""; const price = Number(r.price || r.Price); const stock = Number(r.stock || r.Stock || 0); const image = r.image || r.Image || "";
      const vendorName = r.vendor || r.Vendor || vendors[0]?.name; const vendor = vendors.find((v) => v.name.toLowerCase() === String(vendorName).toLowerCase()) || vendors[0];
      if (!name || Number.isNaN(price)) continue; onAddProduct({ id: crypto.randomUUID(), name, description, price, stock: Number.isNaN(stock) ? 0 : stock, image, vendorId: vendor.id }); added++; }
    toast({ title: `Imported ${added} item${added === 1 ? "" : "s"}`, description: `${file.name}` });
  }
  const vendorProducts = products.filter((p) => vendors.find((v) => v.id === p.vendorId)?.email === (user?.email || ""));
  return (
    <Screen>
      <FontLinks />
      <Display className="text-[28px]">DASHBOARD</Display>
      <div className="grid lg:grid-cols-2 gap-4 mt-3">
        <Surface><div className="p-4 grid gap-3">
          <Display className="text-[22px]">ADD A NEW PRODUCT</Display>
          <Field label="NAME" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Field label="DESCRIPTION" as="textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Field label="PRICE (NGN)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <Field label="STOCK" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
          </div>
          <Field label="IMAGE URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          <input type="file" accept="image/*" ref={fileRef} onChange={(e) => { const f = e.target.files?.[0]; if (f) handleImageFile(f); }} />
          <label className="block"><div className="text-[13px] font-semibold tracking-wider text-black/70 mb-2">VENDOR</div><div className="rounded-[22px] border border-black px-4 py-3"><select className="w-full outline-none" value={form.vendorId} onChange={(e) => setForm({ ...form, vendorId: e.target.value })}>{vendors.map((v) => (<option key={v.id} value={v.id}>{v.name}</option>))}</select></div></label>
          <div className="flex flex-wrap gap-2">
            <button onClick={submit} className="h-11 px-4 rounded-2xl bg-black text-white uppercase text-sm"><Plus className="inline w-4 h-4 mr-2" />Add product</button>
            <label className="h-11 px-4 rounded-2xl border inline-flex items-center gap-2 cursor-pointer"><Upload className="w-4 h-4" /> Import CSV/XML<input type="file" accept=".csv,.xml" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleBulk(f); }} /></label>
          </div>
        </div></Surface>
        <Surface><div className="p-4">
          <Display className="text-[22px]">INVENTORY</Display>
          <div className="grid gap-3 mt-3">
            {vendorProducts.length === 0 && <p className="text-sm text-black/60">No products yet.</p>}
            {vendorProducts.map((p) => (
              <div key={p.id} className="flex items-center gap-3 p-2 border border-black/10 rounded-xl">
                <img src={p.image} alt={p.name} className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-lg" loading="lazy" />
                <div className="flex-1 min-w-0"><p className="font-medium truncate">{p.name}</p><p className="text-xs text-black/60">{NGN(p.price)} • Stock: {p.stock}</p></div>
                <button onClick={() => onRemoveProduct(p.id)} className="h-10 px-3 rounded-2xl border"><Trash2 className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        </div></Surface>
      </div>
    </Screen>
  );
}

function CartScreen({ cart, products, vendors, onRemove, onCheckout }) {
  const items = cart.map(({ productId, qty }) => ({ product: products.find((p) => p.id === productId), vendor: vendors.find((v) => v.id === products.find((p) => p.id === productId)?.vendorId), qty }));
  const total = items.reduce((sum, it) => sum + (it.product?.price ?? 0) * it.qty, 0);
  return (
    <Screen>
      <FontLinks />
      <Display className="text-[28px]">YOUR CART</Display>
      <Surface><div className="p-4 grid gap-3">
        {items.length === 0 && <p className="text-sm text-black/60">Cart is empty.</p>}
        {items.map((it, idx) => (
          <div key={idx} className="flex items-center gap-3 p-2 border border-black/10 rounded-xl">
            <img src={it.product?.image} className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded" />
            <div className="flex-1 min-w-0"><p className="font-medium truncate">{it.product?.name}</p><p className="text-xs text-black/60">{NGN(it.product?.price)} × {it.qty} • <span className="underline">{it.vendor?.name}</span></p></div>
            <button onClick={() => onRemove(it.product.id)} className="h-10 px-3 rounded-2xl border"><X className="w-4 h-4" /></button>
          </div>
        ))}
        {items.length > 0 && (
          <div className="flex items-center justify-between pt-2 border-t border-black/10">
            <p className="text-lg font-medium">Total: {NGN(total)}</p>
            <button onClick={onCheckout} className="h-11 px-4 rounded-2xl bg-black text-white uppercase text-sm"><Package className="inline w-4 h-4 mr-2" />Checkout</button>
          </div>
        )}
      </div></Surface>
    </Screen>
  );
}

function BrandHeader() {
  return (
    <div className="flex flex-col items-center mb-10"><Display className="text-[72px] leading-none">PD</Display><div className="font-semibold tracking-wider">HEALTHCARE AT YOUR DOORSTEP</div></div>
  );
}
function SignInUser({ onSubmit, go }) {
  const [email, setEmail] = useState(""); const [name, setName] = useState("");
  return (
    <div className="min-h-screen pt-10 pb-16 px-6 max-w-xl mx-auto">
      <FontLinks />
      <BrandHeader />
      <div className="grid gap-4">
        <Field label="DISPLAY NAME" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" />
        <Field label="EMAIL" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@example.com" />
      </div>
      <button disabled={!email || !name} onClick={() => onSubmit({ id: crypto.randomUUID(), name, email, role: "customer" })} className="w-full mt-6 bg-black text-white rounded-[22px] h-14 text-[22px] font-semibold disabled:opacity-50">SIGN IN</button>
      <div className="mt-8"><div className="flex items-center gap-2 opacity-70"><div className="flex-1 h-px bg-black" />NEED AN ACCOUNT?<div className="flex-1 h-px bg-black" /></div><button onClick={() => go("signup-user")} className="w-full mt-3 border border-black rounded-[22px] h-14 text-[22px] font-semibold">SIGN UP</button></div>
    </div>
  );
}
function SignInPharm({ onSubmit, go }) {
  const [email, setEmail] = useState(""); const [name, setName] = useState("");
  return (
    <div className="min-h-screen pt-10 pb-16 px-6 max-w-xl mx-auto">
      <FontLinks />
      <BrandHeader />
      <div className="grid gap-4">
        <Field label="PHARM NAME" value={name} onChange={(e) => setName(e.target.value)} placeholder="HealthPlus Pharmacy" />
        <Field label="EMAIL" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="pharm@example.com" />
      </div>
      <button disabled={!email || !name} onClick={() => onSubmit({ id: crypto.randomUUID(), name, email, role: "vendor" })} className="w-full mt-6 bg-black text-white rounded-[22px] h-14 text-[22px] font-semibold disabled:opacity-50">SIGN IN</button>
      <div className="mt-8"><div className="flex items-center gap-2 opacity-70"><div className="flex-1 h-px bg-black" />NEED AN ACCOUNT?<div className="flex-1 h-px bg-black" /></div><button onClick={() => go("signup-pharm")} className="w-full mt-3 border border-black rounded-[22px] h-14 text-[22px] font-semibold">REGISTER PHARMACY</button></div>
    </div>
  );
}
function SignUpPharm({ go, onSubmit }) {
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [address, setAddress] = useState(""); const [phone, setPhone] = useState("");
  return (
    <div className="min-h-screen pb-16 px-6 pt-10 max-w-xl mx-auto">
      <FontLinks />
      <BrandHeader />
      <div className="grid gap-4">
        <Field label="PHARM NAME" value={name} onChange={(e) => setName(e.target.value)} placeholder="HealthPlus Pharmacy" />
        <Field label="EMAIL" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="pharm@example.com" />
        <label className="block"><div className="text-[13px] font-semibold tracking-wider text-black/70 mb-2">CATEGORY</div><div className="rounded-[22px] border border-black px-4 py-3"><select className="w-full outline-none font-semibold"><option>Retail Pharmacy</option><option>Hospital Pharmacy</option><option>Online Vendor</option></select></div></label>
        <Field label="PHONE NUMBER" type="tel" value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="0800 000 0000" />
        <Field label="ADDRESS" value={address} onChange={(e)=>setAddress(e.target.value)} placeholder="No. 1 Health St, Abuja" as="textarea" />
      </div>
      <button disabled={!name || !email} onClick={() => onSubmit({ id: crypto.randomUUID(), name, email, role: "vendor", address, phone })} className="w-full mt-6 bg-black text-white rounded-[22px] h-14 text-[22px] font-semibold disabled:opacity-50">REGISTER</button>
      <div className="mt-8"><div className="flex items-center gap-2 opacity-70"><div className="flex-1 h-px bg-black" />ALREADY HAVE AN ACCOUNT?<div className="flex-1 h-px bg-black" /></div><button onClick={() => go("signin-pharm")} className="w-full mt-3 border border-black rounded-[22px] h-14 text-[22px] font-semibold">SIGN IN</button></div>
      <p className="text-center text-xs mt-6 text-black/70">BY SIGNING UP, YOU AGREE TO OUR <span className="underline">TERMS AND CONDITIONS</span></p>
    </div>
  );
}
function SignUpUser({ go, onSubmit }) {
  const [name, setName] = useState(""); const [email, setEmail] = useState("");
  return (
    <div className="min-h-screen pb-16 px-6 pt-10 max-w-xl mx-auto">
      <FontLinks />
      <BrandHeader />
      <div className="grid gap-4">
        <Field label="DISPLAY NAME" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" />
        <Field label="EMAIL" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@example.com" />
        <label className="block"><div className="text-[13px] font-semibold tracking-wider text-black/70 mb-2">CATEGORY</div><div className="rounded-[22px] border border-black px-4 py-3"><select className="w-full outline-none font-semibold"><option>Customer</option><option>Caregiver</option></select></div></label>
        <Field label="PHONE NUMBER" type="tel" placeholder="0800 000 0000" />
        <Field label="CHOOSE PASSWORD" type="password" placeholder="••••••••" />
      </div>
      <button disabled={!name || !email} onClick={() => onSubmit({ id: crypto.randomUUID(), name, email, role: "customer" })} className="w-full mt-6 bg-black text-white rounded-[22px] h-14 text-[22px] font-semibold disabled:opacity-50">SIGN UP</button>
      <div className="mt-6 grid gap-3"><div className="flex items-center gap-2 opacity-70"><div className="flex-1 h-px bg-black" />SIGN UP USING<div className="flex-1 h-px bg-black" /></div><button className="w-full border border-black rounded-[22px] h-12 font-semibold">GOOGLE</button><button className="w-full border border-black rounded-[22px] h-12 font-semibold">APPLE</button></div>
      <div className="mt-8"><div className="flex items-center gap-2 opacity-70"><div className="flex-1 h-px bg-black" />ALREADY HAVE AN ACCOUNT?<div className="flex-1 h-px bg-black" /></div><button onClick={() => go("signin-user")} className="w-full mt-3 border border-black rounded-[22px] h-14 text-[22px] font-semibold">SIGN IN</button></div>
      <p className="text-center text-xs mt-6 text-black/70">BY SIGNING UP, YOU AGREE TO OUR <span className="underline">TERMS AND CONDITIONS</span></p>
    </div>
  );
}
function AuthLanding({ go }) {
  return (
    <div className="min-h-screen pt-10 pb-16 px-6 max-w-xl mx-auto">
      <FontLinks />
      <BrandHeader />
      <div className="grid gap-3">
        <button onClick={() => go("signin-user")} className="w-full h-14 rounded-[22px] bg-black text-white text-[22px] font-semibold">SIGN IN AS CUSTOMER</button>
        <button onClick={() => go("signin-pharm")} className="w-full h-14 rounded-[22px] border border-black text-[22px] font-semibold">SIGN IN AS PHARMACIST</button>
        <div className="mt-6" />
        <button onClick={() => go("signup-user")} className="w-full h-12 rounded-[22px] border">Create a customer account</button>
        <button onClick={() => go("signup-pharm")} className="w-full h-12 rounded-[22px] border">Register a pharmacy</button>
      </div>
    </div>
  );
}

function ProfileScreen({ user, onLogout }) {
  return (
    <Screen>
      <FontLinks />
      <Display className="text-[28px]">PROFILE</Display>
      <Surface>
        <div className="p-4 grid gap-2">
          <div className="font-semibold">{user?.name}</div>
          <div className="text-sm text-black/70">{user?.email}</div>
          <button onClick={onLogout} className="mt-2 h-11 px-4 rounded-2xl border">Logout</button>
        </div>
      </Surface>
    </Screen>
  );
}

export default function App() {
  const [screen, setScreen] = useState("auth");
  const [user, setUser] = useState(null);
  const [vendors, setVendors] = useState(seedVendors);
  const [products, setProducts] = useState(seedProducts);
  const [threads, setThreads] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [selectedVendorId, setSelectedVendorId] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem("pd_state") || "null");
      if (s) {
        setUser(s.user ?? null);
        setVendors(s.vendors?.length ? s.vendors : seedVendors);
        setProducts(s.products?.length ? s.products : seedProducts);
        setThreads(s.threads ?? []);
        setCart(s.cart ?? []);
        setScreen(s.user ? (s.screen ?? "home") : "auth");
      }
    } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem("pd_state", JSON.stringify({ user, vendors, products, threads, cart, screen })) } catch {}
  }, [user, vendors, products, threads, cart, screen]);

  const cartCount = useMemo(() => cart.reduce((s, c) => s + c.qty, 0), [cart]);
  const isVendor = user?.role === "vendor";
  const go = (s) => setScreen(s);

  function addToCart(p) {
    setCart((c) => {
      const i = c.findIndex((x) => x.productId === p.id);
      if (i >= 0) { const next = [...c]; next[i] = { ...next[i], qty: next[i].qty + 1 }; return next; }
      return [...c, { productId: p.id, qty: 1 }];
    });
    toast({ title: "Added to cart", description: p.name });
  }
  function removeFromCart(productId) { setCart((c) => c.filter((x) => x.productId !== productId)); }
  function checkout() { setCart([]); toast({ title: "Order placed", description: "Your pharmacist will contact you shortly." }); }
  function onSend(threadId, text) { setThreads((prev) => prev.map((t) => t.id === threadId ? { ...t, messages: [...t.messages, { senderId: user?.id ?? "guest", text, ts: Date.now() }] } : t)); }
  function ensureThread(vendor) { let t = threads.find((t) => t.with.id === vendor.id); if (!t) { t = { id: crypto.randomUUID(), with: vendor, messages: [] }; setThreads((prev) => [...prev, t]); } return t; }
  function messageVendor(vendor, text = "Hello, I want to place an order.") { const t = ensureThread(vendor); setThreads((prev) => prev.map((th) => th.id === t.id ? { ...th, messages: [...th.messages, { senderId: user?.id ?? "guest", text, ts: Date.now() }] } : th)); setScreen("messages"); }

  function addProduct(p) { setProducts((ps) => [p, ...ps]); }
  function removeProduct(id) { setProducts((ps) => ps.filter((p) => p.id !== id)); }

  const openProduct = (p) => { setSelectedProductId(p.id); setScreen("product"); };
  const openVendor = (v) => { if (!v) return; setSelectedVendorId(v.id); setScreen("vendor"); };

  const signedInScreens = (
    <>
      {screen === "home" && <HomeScreen products={products} vendors={vendors} onAdd={addToCart} openProduct={openProduct} openVendor={openVendor} go={go} />}
      {screen === "products" && <ProductsScreen products={products} vendors={vendors} onAdd={addToCart} openProduct={openProduct} openVendor={openVendor} />}
      {screen === "product" && <ProductDetailsScreen productId={selectedProductId} products={products} vendors={vendors} onAdd={addToCart} openVendor={openVendor} />}
      {screen === "vendor" && <VendorProfileScreen vendorId={selectedVendorId} vendors={vendors} products={products} onAdd={addToCart} onMessage={messageVendor} />}
      {screen === "messages" && <MessagesScreen user={user} threads={threads} onSend={onSend} />}
      {screen === "cart" && <CartScreen cart={cart} products={products} vendors={vendors} onRemove={removeFromCart} onCheckout={checkout} />}
      {screen === "dashboard" && (isVendor ? (
        <DashboardScreen vendors={vendors} products={products} user={user} onAddProduct={addProduct} onRemoveProduct={removeProduct} />
      ) : (
        <Screen><Display className="text-[48px]">DASHBOARD</Display><p className="mt-2 text-black/70">Only pharmacists can access the dashboard.</p></Screen>
      ))}
      {screen === "profile" && <ProfileScreen user={user} onLogout={() => { setUser(null); setScreen("auth"); }} />}
      <BottomNav current={screen} setCurrent={go} cartCount={cartCount} showDashboard={isVendor} />
    </>
  );

  const authScreens = (
    <>
      {screen === "auth" && <AuthLanding go={go} />}
      {screen === "signin-user" && <SignInUser go={go} onSubmit={(u)=>{ setUser(u); setScreen("home"); }} />}
      {screen === "signin-pharm" && <SignInPharm go={go} onSubmit={(u)=>{ setUser(u); setScreen("dashboard"); setVendors((vv)=>{ if (vv.some(x=>x.email===u.email)) return vv; return [{ id: crypto.randomUUID(), name: u.name, email: u.email, phone: "", address: "", bio: "Independent pharmacist on PD." }, ...vv]; }); }} />}
      {screen === "signup-user" && <SignUpUser go={go} onSubmit={(u)=>{ setUser(u); setScreen("home"); }} />}
      {screen === "signup-pharm" && <SignUpPharm go={go} onSubmit={(u)=>{ setUser(u); setScreen("dashboard"); setVendors((vv)=>{ if (vv.some(x=>x.email===u.email)) return vv.map(x=>x.email===u.email?{...x,name:u.name,address:u.address,phone:u.phone}:x); return [{ id: crypto.randomUUID(), name: u.name, email: u.email, phone: u.phone||"", address: u.address||"", bio: "Independent pharmacist on PD." }, ...vv]; }); }} />}
    </>
  );

  const isSignedIn = !!user;
  return (
    <ToastProvider>
      <div className="min-h-screen bg-white text-black flex flex-col items-center">
        {isSignedIn ? signedInScreens : authScreens}
      </div>
    </ToastProvider>
  );
}
