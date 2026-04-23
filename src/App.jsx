import { useState, useEffect, useRef } from "react";
import {
  HiHome, HiShoppingCart, HiQrCode, HiUser, HiCreditCard,
  HiCheckCircle, HiSun, HiMoon, HiStar, HiArrowUp, HiArrowDown,
  HiClipboardDocumentList, HiInbox, HiCamera, HiArchiveBox,
  HiUserCircle, HiIdentification, HiExclamationCircle, HiTruck,
  HiChevronRight
} from "react-icons/hi2";
import { FaGlassWhiskey, FaUserNurse } from "react-icons/fa";

// ─── THEME ────────────────────────────────────────────────────────────────────
const theme = {
  orange: "#F97316",
  orangeLight: "#FED7AA",
  orangeDark: "#EA580C",
  orangePale: "#FFF7ED",
  cream: "#FFFBF5",
  amber: "#F59E0B",
  brown: "#92400E",
  text: "#1C0F00",
  textMid: "#78350F",
  textLight: "#B45309",
  border: "#FDE68A",
  white: "#FFFFFF",
  green: "#16A34A",
  red: "#DC2626",
  gray: "#9CA3AF",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Nunito:wght@400;500;600;700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Nunito', sans-serif; background: ${theme.cream}; color: ${theme.text}; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${theme.orangePale}; }
  ::-webkit-scrollbar-thumb { background: ${theme.orange}; border-radius: 4px; }
  @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }
  @keyframes toastIn { from { transform: translateX(100%); opacity:0; } to { transform: translateX(0); opacity:1; } }
  @keyframes toastOut { from { transform: translateX(0); opacity:1; } to { transform: translateX(110%); opacity:0; } }
  @keyframes shimmer { 0% { background-position: -200px 0; } 100% { background-position: 200px 0; } }
  @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
  .slide-up { animation: slideUp 0.35s ease forwards; }
  .fade-in { animation: fadeIn 0.3s ease forwards; }

  .app-container {
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
    min-height: 100vh;
    padding-bottom: 80px;
  }

  @media (min-width: 768px) {
    .app-container {
      max-width: 800px;
      padding-bottom: 20px;
      padding-top: 80px;
    }
    .grid-2 { grid-template-columns: repeat(2, 1fr) !important; }
    .grid-3 { grid-template-columns: repeat(3, 1fr) !important; }
    .grid-4 { grid-template-columns: repeat(4, 1fr) !important; }
    .desktop-nav { display: flex !important; }
    .mobile-nav { display: none !important; }
  }

  @media (min-width: 1024px) {
    .app-container {
      max-width: 1000px;
    }
    .grid-lg-3 { grid-template-columns: repeat(3, 1fr) !important; }
    .grid-lg-4 { grid-template-columns: repeat(4, 1fr) !important; }
  }

  .nav-btn {
    flex: 1; border: none; background: none; cursor: pointer;
    display: flex; flexDirection: column; alignItems: center; gap: 3;
    padding: 8px 0; transition: all 0.2s;
  }
  .nav-btn:hover { background: ${theme.orangePale}; border-radius: 12px; }
`;

// ─── INITIAL STATE ─────────────────────────────────────────────────────────────
const FARMERS = [
  { id: "f1", name: "Raju Patel", location: "Anand, Gujarat", rating: 4.8, fat: 4.2, verified: true, avatar: <HiUserCircle size={32} /> },
  { id: "f2", name: "Meena Devi", location: "Karnal, Haryana", rating: 4.6, fat: 3.9, verified: true, avatar: <HiUserCircle size={32} /> },
  { id: "f3", name: "Suresh Yadav", location: "Pune, Maharashtra", rating: 4.5, fat: 4.1, verified: false, avatar: <HiUserCircle size={32} /> },
];

const DEMO_BOTTLES = [
  { id: "B001", farmer: "Raju Patel", time: "5:42 AM", fat: 4.2, snf: 8.6, freshness: 94, temp: "4°C", vet: true, batch: "GJ-2024-0421" },
  { id: "B002", farmer: "Meena Devi", time: "6:10 AM", fat: 3.9, snf: 8.3, freshness: 88, temp: "4°C", vet: true, batch: "HR-2024-0421" },
  { id: "B003", farmer: "Suresh Yadav", time: "7:05 AM", fat: 4.1, snf: 8.5, freshness: 79, temp: "5°C", vet: false, batch: "MH-2024-0421" },
];

const INIT_STATE = {
  consumer: {
    wallet: 850,
    transactions: [
      { id: 1, type: "credit", label: "Top-up", amount: 500, date: "Apr 20" },
      { id: 2, type: "debit", label: "Order #ORD-001", amount: 60, date: "Apr 21" },
      { id: 3, type: "credit", label: "Bottle Return", amount: 10, date: "Apr 21" },
    ],
    orders: [
      { id: "ORD-001", farmer: "Raju Patel", qty: 2, shift: "morning", status: "delivered", amount: 60, date: "Apr 21" },
      { id: "ORD-002", farmer: "Meena Devi", qty: 1, shift: "evening", status: "pending", amount: 32, date: "Apr 22" },
    ],
    reviews: {},
  },
  farmer: {
    earnings: 1240,
    supplyLog: [
      { id: 1, date: "Apr 21", shift: "morning", litres: 18, fat: 4.2, amount: 720, paid: true },
      { id: 2, date: "Apr 21", shift: "evening", litres: 13, fat: 4.0, amount: 520, paid: true },
      { id: 3, date: "Apr 22", shift: "morning", litres: 20, fat: 4.3, amount: 800, paid: false },
    ],
    reviews: [
      { id: 1, user: "Priya S.", rating: 5, text: "Very fresh milk, loved it!", date: "Apr 21" },
      { id: 2, user: "Amit K.", rating: 4, text: "Good quality, timely delivery", date: "Apr 20" },
    ],
    notifications: true,
    bankLinked: true,
  },
};

// ─── TOAST ────────────────────────────────────────────────────────────────────
function Toast({ msg, onDone }) {
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 2500);
    const t2 = setTimeout(onDone, 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  return (
    <div style={{
      position: "fixed", top: 20, right: 16, zIndex: 9999,
      background: theme.text, color: "#fff",
      padding: "12px 18px", borderRadius: 14,
      fontFamily: "'Nunito', sans-serif", fontWeight: 600, fontSize: 13,
      boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
      animation: `${leaving ? "toastOut" : "toastIn"} 0.4s ease forwards`,
      display: "flex", alignItems: "center", gap: 8, maxWidth: 280,
    }}>
      <HiCheckCircle size={18} color={theme.green} /> {msg}
    </div>
  );
}

function useToast() {
  const [toasts, setToasts] = useState([]);
  const show = (msg) => setToasts(t => [...t, { id: Date.now(), msg }]);
  const remove = (id) => setToasts(t => t.filter(x => x.id !== id));
  const Toasts = () => <>{toasts.map(t => <Toast key={t.id} msg={t.msg} onDone={() => remove(t.id)} />)}</>;
  return { show, Toasts };
}

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function Card({ children, style = {} }) {
  return (
    <div style={{
      background: theme.white, borderRadius: 18, padding: "16px",
      boxShadow: "0 2px 12px rgba(249,115,22,0.08)",
      border: `1px solid ${theme.border}`, ...style
    }}>
      {children}
    </div>
  );
}

function Btn({ children, onClick, variant = "primary", size = "md", style = {}, disabled = false }) {
  const base = {
    borderRadius: 12, border: "none", cursor: disabled ? "not-allowed" : "pointer",
    fontFamily: "'Nunito', sans-serif", fontWeight: 700,
    transition: "all 0.18s ease", display: "inline-flex",
    alignItems: "center", justifyContent: "center", gap: 6,
    opacity: disabled ? 0.5 : 1,
  };
  const sizes = { sm: { padding: "7px 14px", fontSize: 12 }, md: { padding: "11px 20px", fontSize: 14 }, lg: { padding: "14px 28px", fontSize: 15 } };
  const variants = {
    primary: { background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`, color: "#fff", boxShadow: `0 4px 16px ${theme.orange}40` },
    secondary: { background: theme.orangePale, color: theme.orangeDark, border: `1px solid ${theme.orangeLight}` },
    ghost: { background: "transparent", color: theme.orange, border: `1.5px solid ${theme.orange}` },
    danger: { background: "#FEE2E2", color: theme.red },
    green: { background: "#DCFCE7", color: theme.green },
  };
  return (
    <button onClick={disabled ? undefined : onClick}
      style={{ ...base, ...sizes[size], ...variants[variant], ...style }}>
      {children}
    </button>
  );
}

function Badge({ children, color = "orange" }) {
  const colors = {
    orange: { bg: theme.orangeLight, text: theme.orangeDark },
    green: { bg: "#DCFCE7", text: "#15803D" },
    red: { bg: "#FEE2E2", text: "#B91C1C" },
    gray: { bg: "#F3F4F6", text: "#6B7280" },
    amber: { bg: "#FEF3C7", text: "#B45309" },
  };
  const c = colors[color] || colors.orange;
  return (
    <span style={{ background: c.bg, color: c.text, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
      {children}
    </span>
  );
}

// ─── BOTTOM NAV ───────────────────────────────────────────────────────────────
function NavContent({ tabs, active, setActive, isDesktop = false }) {
  return (
    <div style={{
      display: "flex", width: "100%", gap: isDesktop ? 16 : 0,
      justifyContent: isDesktop ? "center" : "space-around",
      alignItems: "center", maxWidth: isDesktop ? 1000 : "none", margin: "0 auto",
      padding: isDesktop ? "0 20px" : "0",
    }}>
      {isDesktop && (
        <div style={{ marginRight: "auto", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 24 }}>🥛</span>
          <span style={{ fontWeight: 800, color: theme.orangeDark, fontSize: 18, fontFamily: "'Sora', sans-serif" }}>Doodh Setu</span>
        </div>
      )}
      {tabs.map(tab => (
        <button key={tab.id} onClick={() => setActive(tab.id)}
          className="nav-btn"
          style={{
            flex: isDesktop ? "0 0 auto" : 1,
            padding: isDesktop ? "8px 16px" : "4px 0",
            flexDirection: isDesktop ? "row" : "column",
            gap: isDesktop ? 8 : 3,
            minWidth: isDesktop ? 100 : "none",
          }}>
          <div style={{
            fontSize: 20, lineHeight: 1,
            filter: active === tab.id ? "none" : "grayscale(1) opacity(0.5)",
            transform: active === tab.id ? "scale(1.15)" : "scale(1)",
            transition: "all 0.2s",
          }}>{tab.icon}</div>
          <span style={{
            fontSize: isDesktop ? 14 : 10, fontWeight: active === tab.id ? 800 : 600,
            color: active === tab.id ? theme.orange : theme.gray,
            fontFamily: "'Nunito', sans-serif",
          }}>{tab.label}</span>
          {!isDesktop && active === tab.id && (
            <div style={{ width: 4, height: 4, borderRadius: "50%", background: theme.orange }} />
          )}
        </button>
      ))}
    </div>
  );
}

function BottomNav({ tabs, active, setActive }) {
  return (
    <>
      {/* Mobile Nav */}
      <div className="mobile-nav" style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 1000,
        background: theme.white, borderTop: `1px solid ${theme.border}`,
        padding: "8px 4px 14px",
        boxShadow: "0 -4px 20px rgba(249,115,22,0.1)",
      }}>
        <NavContent tabs={tabs} active={active} setActive={setActive} />
      </div>

      {/* Desktop Nav */}
      <div className="desktop-nav" style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: theme.white, borderBottom: `1px solid ${theme.border}`,
        padding: "10px 0", display: "none",
        boxShadow: "0 4px 20px rgba(249,115,22,0.05)",
      }}>
        <NavContent tabs={tabs} active={active} setActive={setActive} isDesktop />
      </div>
    </>
  );
}

// ─── HEADER ───────────────────────────────────────────────────────────────────
function Header({ title, subtitle, right, emoji }) {
  return (
    <div style={{
      background: `linear-gradient(135deg, ${theme.orange} 0%, ${theme.orangeDark} 100%)`,
      padding: "20px 20px 24px", borderRadius: "0 0 24px 24px",
      marginBottom: 16, width: "100%",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          {emoji && <div style={{ fontSize: 28, marginBottom: 4 }}>{emoji}</div>}
          <h1 style={{ color: "#fff", fontSize: 22, fontWeight: 800, fontFamily: "'Sora', sans-serif" }}>{title}</h1>
          {subtitle && <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, marginTop: 2 }}>{subtitle}</p>}
        </div>
        {right}
      </div>
    </div>
  );
}

// ─── LOGIN SCREEN ─────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [role, setRole] = useState("consumer");
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const CREDS = { consumer: { user: "consumer", pass: "1234" }, farmer: { user: "farmer", pass: "1234" } };

  const handleLogin = () => {
    setErr("");
    const c = CREDS[role];
    if (user === c.user && pass === c.pass) {
      setLoading(true);
      setTimeout(() => onLogin(role), 1000);
    } else {
      setErr("Invalid credentials. Try consumer/1234 or farmer/1234");
    }
  };

  const inputStyle = {
    width: "100%", padding: "13px 16px", borderRadius: 12, border: `1.5px solid ${theme.border}`,
    fontSize: 15, fontFamily: "'Nunito', sans-serif", fontWeight: 600,
    background: theme.orangePale, color: theme.text, outline: "none",
  };

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(160deg, #FFF7ED 0%, #FED7AA 60%, #F97316 100%)`, display: "flex", flexDirection: "column", justifyContent: "center", padding: 24 }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ display: "inline-flex", background: theme.white, padding: 15, borderRadius: 24, marginBottom: 12, boxShadow: "0 10px 25px rgba(249,115,22,0.2)" }}>
          <FaGlassWhiskey size={40} color={theme.orange} />
        </div>
        <h1 style={{ fontFamily: "'Sora', sans-serif", fontSize: 30, fontWeight: 800, color: theme.text }}>Doodh Setu</h1>
        <p style={{ color: theme.textMid, fontSize: 14, fontWeight: 500, marginTop: 4 }}>Farm-fresh milk, straight to your homes</p>
      </div>

      <Card style={{ maxWidth: 380, margin: "0 auto", width: "100%", padding: 24 }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 20, background: theme.orangePale, padding: 4, borderRadius: 12 }}>
          {["consumer", "farmer"].map(r => (
            <button key={r} onClick={() => { setRole(r); setErr(""); }}
              style={{
                flex: 1, padding: "9px 0", borderRadius: 9, border: "none", cursor: "pointer",
                fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 13,
                background: role === r ? `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})` : "transparent",
                color: role === r ? "#fff" : theme.textMid, transition: "all 0.2s",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}>
              {r === "consumer" ? <><HiShoppingCart /> Consumer</> : <><HiUser /> Farmer</>}
            </button>
          ))}
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, fontWeight: 700, color: theme.textLight, display: "block", marginBottom: 5 }}>USERNAME</label>
          <input style={inputStyle} placeholder={role === "consumer" ? "priya" : "raju"} value={user}
            onChange={e => setUser(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 12, fontWeight: 700, color: theme.textLight, display: "block", marginBottom: 5 }}>PASSWORD</label>
          <input style={inputStyle} type="password" placeholder="1234" value={pass}
            onChange={e => setPass(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
        </div>

        {err && <div style={{ background: "#FEE2E2", color: theme.red, fontSize: 12, padding: "9px 12px", borderRadius: 8, marginBottom: 12, fontWeight: 600 }}>{err}</div>}

        <Btn onClick={handleLogin} size="lg" style={{ width: "100%" }} disabled={loading}>
          {loading ? "Signing in…" : "Sign In →"}
        </Btn>


      </Card>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// CONSUMER APP
// ════════════════════════════════════════════════════════════════════════════════

function ConsumerHome({ state, onAction }) {
  const delivery = state.orders.find(o => o.status === "pending");
  return (
    <div className="slide-up" style={{ padding: "0 0 100px" }}>
      <div style={{
        background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
        padding: "24px 20px 36px", borderRadius: "0 0 28px 28px",
      }}>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, marginBottom: 2 }}>Good morning,</p>
        <h1 style={{ color: "#fff", fontSize: 24, fontWeight: 800, fontFamily: "'Sora', sans-serif" }}>Priya </h1>
        <div style={{ marginTop: 16, background: "rgba(255,255,255,0.18)", borderRadius: 16, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 11, fontWeight: 600 }}>WALLET BALANCE</p>
            <p style={{ color: "#fff", fontSize: 28, fontWeight: 800, fontFamily: "'Sora', sans-serif" }}>₹{state.wallet}</p>
          </div>
          <div style={{ fontSize: 40 }}><HiCreditCard color="#fff" /></div>
        </div>
      </div>

      <div style={{ padding: "0 16px", marginTop: -14 }}>
        <div className="grid-2 grid-lg-3" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 14, marginBottom: 14 }}>
          {delivery && (
            <Card style={{ borderLeft: `4px solid ${theme.amber}`, background: "#FFFBF0" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ fontSize: 28, color: theme.amber }}><HiTruck /></div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 14 }}>Today's Delivery</p>
                  <p style={{ fontSize: 12, color: theme.textMid }}>
                    {delivery.qty}L from {delivery.farmer} · <Badge color="amber">Pending</Badge>
                  </p>
                </div>
              </div>
            </Card>
          )}

          <Card style={{ background: theme.orangePale, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ color: theme.textLight, fontSize: 11, fontWeight: 700 }}>AVAILABLE CREDIT</p>
              <p style={{ color: theme.orangeDark, fontSize: 24, fontWeight: 800 }}>₹{state.wallet}</p>
            </div>
            <div style={{ fontSize: 32, color: theme.orangeDark }}><HiCreditCard /></div>
          </Card>
        </div>

        <h2 style={{ fontSize: 15, fontWeight: 800, color: theme.text, marginBottom: 10, marginTop: 6 }}>Quick Actions</h2>
        <div className="grid-2 grid-4" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
          {[
            { icon: <HiShoppingCart />, label: "Order Milk", color: theme.orange, action: "order" },
            { icon: <HiQrCode />, label: "Scan QR", color: "#7C3AED", action: "scan" },
            { icon: <HiCreditCard />, label: "Top-up Wallet", color: theme.green, action: "wallet" },
            { icon: <HiArchiveBox />, label: "My Deliveries", color: "#0EA5E9", action: "deliveries" },
          ].map(q => (
            <button key={q.action} onClick={() => onAction(q.action)}
              style={{
                background: theme.white, border: `1.5px solid ${theme.border}`, borderRadius: 16,
                padding: "16px", cursor: "pointer", textAlign: "center",
                boxShadow: "0 2px 8px rgba(249,115,22,0.07)", transition: "all 0.2s",
              }}>
              <div style={{ fontSize: 26, marginBottom: 5 }}>{q.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: theme.text, fontFamily: "'Nunito', sans-serif" }}>{q.label}</div>
            </button>
          ))}
        </div>

        <h2 style={{ fontSize: 15, fontWeight: 800, color: theme.text, marginBottom: 10 }}>Recent Orders</h2>
        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 10 }}>
          {state.orders.slice().reverse().slice(0, 4).map(o => (
            <Card key={o.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 13 }}>{o.id}</p>
                  <p style={{ fontSize: 12, color: theme.textMid }}>{o.farmer} · {o.qty}L · {o.shift}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontWeight: 700, color: theme.orange }}>₹{o.amount}</p>
                  <Badge color={o.status === "delivered" ? "green" : "amber"}>{o.status}</Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function ConsumerOrder({ state, onOrder, toast }) {
  const [shift, setShift] = useState("morning");
  const [selectedFarmer, setSelectedFarmer] = useState(FARMERS[0]);
  const [qty, setQty] = useState(2);
  const [confirmed, setConfirmed] = useState(false);

  const pricePerL = 32;
  const deposit = qty * 10;
  const total = qty * pricePerL + deposit;
  const canAfford = state.wallet >= total;

  const handleOrder = () => {
    if (!canAfford) { toast("Insufficient wallet balance!"); return; }
    onOrder({ farmer: selectedFarmer.name, qty, shift, amount: total, deposit });
    setConfirmed(true);
    toast(`Order placed! ₹${total} deducted (₹${deposit} deposit)`);
    setTimeout(() => setConfirmed(false), 3000);
  };

  return (
    <div className="slide-up" style={{ padding: "0 0 100px" }}>
      <Header title="Order Milk" subtitle="Fresh from the farm" emoji={<HiShoppingCart />} />
      <div style={{ padding: "0 16px" }}>

        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
          <Card style={{ marginBottom: 0 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: theme.textLight, marginBottom: 10 }}>DELIVERY SHIFT</p>
            <div style={{ display: "flex", gap: 8 }}>
              {["morning", "evening"].map(s => (
                <button key={s} onClick={() => setShift(s)} style={{
                  flex: 1, padding: "12px", borderRadius: 12, border: `2px solid ${shift === s ? theme.orange : theme.border}`,
                  background: shift === s ? theme.orangePale : theme.white, cursor: "pointer",
                  fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 13, color: shift === s ? theme.orangeDark : theme.textMid,
                  transition: "all 0.2s",
                }}>
                  {s === "morning" ? <><HiSun /> Morning</> : <><HiMoon /> Evening</>}
                  <div style={{ fontSize: 11, fontWeight: 500, marginTop: 2, color: theme.gray }}>
                    {s === "morning" ? "6–8 AM" : "5–7 PM"}
                  </div>
                </button>
              ))}
            </div>
          </Card>

          <Card style={{ marginBottom: 0 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: theme.textLight, marginBottom: 10 }}>QUANTITY</p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={{
                width: 40, height: 40, borderRadius: "50%", border: `2px solid ${theme.orange}`,
                background: theme.white, fontSize: 20, cursor: "pointer", color: theme.orange, fontWeight: 800,
              }}>−</button>
              <div style={{ textAlign: "center" }}>
                <span style={{ fontSize: 36, fontWeight: 800, color: theme.text, fontFamily: "'Sora', sans-serif" }}>{qty}</span>
                <span style={{ fontSize: 14, color: theme.textMid, marginLeft: 4 }}>litres</span>
              </div>
              <button onClick={() => setQty(Math.min(10, qty + 1))} style={{
                width: 40, height: 40, borderRadius: "50%", border: "none",
                background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`, fontSize: 20,
                cursor: "pointer", color: "#fff", fontWeight: 800,
              }}>+</button>
            </div>
          </Card>
        </div>

        <Card style={{ margin: "16px 0" }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: theme.textLight, marginBottom: 10 }}>SELECT FARMER</p>
          <div className="grid-2 grid-lg-3" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 8 }}>
            {FARMERS.map(f => (
              <div key={f.id} onClick={() => setSelectedFarmer(f)} style={{
                display: "flex", gap: 12, alignItems: "center", padding: "10px 12px", borderRadius: 12,
                border: `2px solid ${selectedFarmer.id === f.id ? theme.orange : theme.border}`,
                background: selectedFarmer.id === f.id ? theme.orangePale : "transparent",
                cursor: "pointer", transition: "all 0.2s",
              }}>
                <div style={{ fontSize: 28 }}>{f.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{f.name}</div>
                  <div style={{ fontSize: 11, color: theme.textMid }}>{f.location}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: theme.amber, display: "flex", alignItems: "center", gap: 2 }}>
                    <HiStar /> {f.rating}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card style={{ marginBottom: 14, background: canAfford ? theme.orangePale : "#FEE2E2", borderColor: canAfford ? theme.orange : theme.red }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: theme.textLight, marginBottom: 8 }}>ORDER SUMMARY</p>
          {[
            ["Milk", `${qty}L × ₹${pricePerL}`, `₹${qty * pricePerL}`],
            ["Bottle Deposit", `${qty} × ₹10`, `₹${deposit}`],
          ].map(([l, m, v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
              <span style={{ color: theme.textMid }}>{l} <span style={{ color: theme.gray, fontSize: 11 }}>{m}</span></span>
              <span style={{ fontWeight: 600 }}>{v}</span>
            </div>
          ))}
          <div style={{ borderTop: `1px solid ${theme.border}`, marginTop: 8, paddingTop: 8, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontWeight: 800 }}>Total</span>
            <span style={{ fontWeight: 800, color: theme.orangeDark, fontSize: 16 }}>₹{total}</span>
          </div>
          <div style={{ marginTop: 6, fontSize: 11, color: canAfford ? theme.green : theme.red, fontWeight: 700 }}>
            {canAfford ? `Wallet: ₹${state.wallet} → ₹${state.wallet - total} after order` : `Insufficient balance (need ₹${total - state.wallet} more)`}
          </div>
        </Card>

        <Btn onClick={handleOrder} size="lg" style={{ width: "100%" }} disabled={!canAfford}>
          {confirmed ? "✓ Order Placed!" : "Confirm Order"}
        </Btn>
      </div>
    </div>
  );
}

function ConsumerDeliveries({ state, hideHeader = false }) {
  const [filter, setFilter] = useState("all");
  const filtered = state.orders.filter(o => filter === "all" || o.shift === filter || (filter === "pending" && o.status === "pending")).reverse();

  return (
    <div className="slide-up" style={{ padding: hideHeader ? "0" : "0 0 100px" }}>
      {!hideHeader && <Header title="My Deliveries" subtitle={`${state.orders.length} total orders`} emoji={<HiArchiveBox />} />}
      <div style={{ padding: "0 16px" }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto", paddingBottom: 4 }}>
          {["all", "morning", "evening", "pending"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "7px 14px", borderRadius: 20, border: `1.5px solid ${filter === f ? theme.orange : theme.border}`,
              background: filter === f ? theme.orange : theme.white, color: filter === f ? "#fff" : theme.textMid,
              fontSize: 12, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap",
              fontFamily: "'Nunito', sans-serif", transition: "all 0.2s",
              display: "flex", alignItems: "center", gap: 4,
            }}>
              {f === "all" ? "All" : f === "morning" ? <><HiSun /> Morning</> : f === "evening" ? <><HiMoon /> Evening</> : <><HiExclamationCircle /> Pending</>}
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "40px 0", color: theme.textMid }}>
            <div style={{ fontSize: 40 }}><HiInbox /></div>
            <p style={{ marginTop: 8, fontWeight: 600 }}>No orders found</p>
          </div>
        )}

        <div className="grid-2 grid-lg-3" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 10 }}>
          {filtered.map(o => (
            <Card key={o.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                    <span style={{ fontWeight: 800, fontSize: 13 }}>#{o.id}</span>
                    <Badge color={o.status === "delivered" ? "green" : "amber"}>{o.status}</Badge>
                  </div>
                  <p style={{ fontSize: 12, color: theme.textMid }}>{o.farmer}</p>
                  <p style={{ fontSize: 12, color: theme.textMid, display: "flex", alignItems: "center", gap: 4 }}>
                    {o.qty}L · {o.shift === "morning" ? <HiSun /> : <HiMoon />} {o.shift} · {o.date}
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontWeight: 800, color: theme.orangeDark, fontSize: 15 }}>₹{o.amount}</p>
                  {o.status === "delivered" && (
                    <span style={{ fontSize: 10, color: theme.green }}>+₹{o.qty * 10} returned</span>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function ConsumerScan({ state, onReview, toast }) {
  const [selected, setSelected] = useState(null);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");

  const handleReview = (bottleId) => {
    if (!rating) { toast("Please select a star rating"); return; }
    onReview(bottleId, rating, reviewText);
    toast("Review submitted! Thank you 🙏");
    setRating(0); setReviewText("");
  };

  if (selected) {
    const b = selected;
    const reviewed = state.reviews[b.id];
    return (
      <div className="slide-up" style={{ padding: "0 0 100px" }}>
        <div style={{ background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`, padding: "20px", borderRadius: "0 0 24px 24px" }}>
          <button onClick={() => setSelected(null)} style={{ background: "rgba(255,255,255,0.2)", border: "none", color: "#fff", padding: "6px 14px", borderRadius: 20, cursor: "pointer", fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 13, marginBottom: 12 }}>← Back</button>
          <h2 style={{ color: "#fff", fontSize: 20, fontWeight: 800, fontFamily: "'Sora', sans-serif" }}>Bottle #{b.id}</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 12 }}>Batch: {b.batch}</p>
        </div>
        <div style={{ padding: "16px 16px 0" }}>
          <Card style={{ marginBottom: 12 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: theme.textLight, marginBottom: 10 }}>MILK IDENTITY</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                ["Farmer", b.farmer, <HiUser />],
                ["Collected", b.time, <HiSun />],
                ["Fat %", `${b.fat}%`, <FaGlassWhiskey />],
                ["SNF", `${b.snf}%`, <HiCheckCircle />],
                ["Temp", b.temp, <HiSun />],
                ["Vet", b.vet ? "✓ Certified" : "⚠ Pending", <FaUserNurse />],
              ].map(([k, v, icon]) => (
                <div key={k} style={{ background: theme.orangePale, padding: "10px 12px", borderRadius: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, color: theme.textLight, marginBottom: 2 }}>
                    {icon} <span style={{ fontSize: 11 }}>{k}</span>
                  </div>
                  <p style={{ fontSize: 13, fontWeight: 700, color: theme.text }}>{v}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: theme.textLight }}>FRESHNESS</p>
              <p style={{ fontSize: 13, fontWeight: 800, color: b.freshness > 85 ? theme.green : b.freshness > 70 ? theme.amber : theme.red }}>{b.freshness}%</p>
            </div>
            <div style={{ background: theme.border, borderRadius: 8, height: 10, overflow: "hidden" }}>
              <div style={{
                height: "100%", borderRadius: 8, transition: "width 1s ease",
                background: b.freshness > 85 ? `linear-gradient(90deg, #16A34A, #4ADE80)` : b.freshness > 70 ? `linear-gradient(90deg, ${theme.amber}, #FCD34D)` : `linear-gradient(90deg, ${theme.red}, #F87171)`,
                width: `${b.freshness}%`,
              }} />
            </div>
          </Card>

          {!reviewed ? (
            <Card>
              <p style={{ fontSize: 12, fontWeight: 700, color: theme.textLight, marginBottom: 10 }}>RATE THIS MILK</p>
              <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
                {[1, 2, 3, 4, 5].map(s => (
                  <button key={s} onClick={() => setRating(s)} style={{
                    fontSize: 24, border: "none", background: "none", cursor: "pointer",
                    filter: s <= rating ? "none" : "grayscale(1) opacity(0.4)", transition: "all 0.15s",
                    transform: s <= rating ? "scale(1.1)" : "scale(1)",
                    color: s <= rating ? theme.amber : theme.gray,
                  }}><HiStar /></button>
                ))}
              </div>
              <textarea value={reviewText} onChange={e => setReviewText(e.target.value)}
                placeholder="Share your experience (optional)..."
                style={{
                  width: "100%", padding: "10px 12px", borderRadius: 10, border: `1.5px solid ${theme.border}`,
                  fontFamily: "'Nunito', sans-serif", fontSize: 13, resize: "none", height: 70, marginBottom: 10, outline: "none",
                }} />
              <Btn onClick={() => handleReview(b.id)} style={{ width: "100%" }}>Submit Review</Btn>
            </Card>
          ) : (
            <Card style={{ background: "#DCFCE7", borderColor: "#86EFAC", textAlign: "center" }}>
              <div style={{ fontSize: 28, color: theme.green, display: "flex", justifyContent: "center" }}><HiCheckCircle /></div>
              <p style={{ fontWeight: 700, color: theme.green, marginTop: 6 }}>Review submitted! You rated {reviewed.rating} <HiStar style={{ display: "inline", verticalAlign: "middle" }} /></p>
            </Card>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="slide-up" style={{ padding: "0 0 100px" }}>
      <Header title="Scan QR Code" subtitle="Verify your milk's origin" emoji={<HiQrCode />} />
      <div style={{ padding: "0 16px" }}>
        <Card style={{ marginBottom: 16, textAlign: "center", padding: "24px", background: theme.orangePale }}>
          <div style={{ fontSize: 48, marginBottom: 8, animation: "bounce 2s infinite", color: theme.orange }}>
            <HiCamera />
          </div>
          <p style={{ fontWeight: 700, color: theme.textMid }}>Tap a demo bottle below to simulate scan</p>
        </Card>

        <p style={{ fontSize: 12, fontWeight: 700, color: theme.textLight, marginBottom: 10 }}>DEMO BOTTLES</p>
        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 10 }}>
          {DEMO_BOTTLES.map(b => (
            <Card key={b.id} style={{ cursor: "pointer" }} >
              <div onClick={() => setSelected(b)} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ fontSize: 32, background: theme.orangePale, width: 52, height: 52, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", color: theme.orange }}>
                  <FaGlassWhiskey />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, fontSize: 13 }}>Bottle #{b.id}</p>
                  <p style={{ fontSize: 11, color: theme.textMid }}>{b.farmer} · {b.time}</p>
                  <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                    <Badge color={b.freshness > 85 ? "green" : b.freshness > 70 ? "amber" : "red"}>Fresh {b.freshness}%</Badge>
                    {b.vet && <Badge color="green">Verified</Badge>}
                  </div>
                </div>
                <div style={{ color: theme.orange, fontSize: 18 }}><HiChevronRight /></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function ConsumerWallet({ state, onTopup, toast, hideHeader = false }) {
  const [amount, setAmount] = useState(200);
  const [method, setMethod] = useState("upi");
  const [topping, setTopping] = useState(false);

  const handleTopup = () => {
    setTopping(true);
    setTimeout(() => {
      onTopup(amount, method);
      toast(`₹${amount} added via ${method.toUpperCase()}!`);
      setTopping(false);
    }, 1200);
  };

  return (
    <div className="slide-up" style={{ padding: hideHeader ? "0" : "0 0 100px" }}>
      {!hideHeader && (
        <div style={{
          background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`,
          padding: "24px 20px 36px", borderRadius: "0 0 28px 28px",
        }}>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 12, fontWeight: 600, marginBottom: 2 }}>CURRENT BALANCE</p>
          <h1 style={{ color: "#fff", fontSize: 40, fontWeight: 800, fontFamily: "'Sora', sans-serif" }}>₹{state.wallet}</h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 12, marginTop: 4 }}>Available to spend</p>
        </div>
      )}

      <div style={{ padding: hideHeader ? "0" : "0 16px", marginTop: hideHeader ? 0 : -14 }}>
        <Card style={{ marginBottom: 12 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: theme.textLight, marginBottom: 10 }}>TOP-UP AMOUNT</p>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
            {[50, 100, 200, 500, 1000].map(a => (
              <button key={a} onClick={() => setAmount(a)} style={{
                padding: "8px 14px", borderRadius: 20, border: `1.5px solid ${amount === a ? theme.orange : theme.border}`,
                background: amount === a ? theme.orange : theme.white, color: amount === a ? "#fff" : theme.textMid,
                fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'Nunito', sans-serif",
              }}>₹{a}</button>
            ))}
          </div>

          <p style={{ fontSize: 12, fontWeight: 700, color: theme.textLight, marginBottom: 8 }}>PAYMENT METHOD</p>
          <div style={{ display: "flex", gap: 8 }}>
            {[["upi", "UPI", <HiQrCode />], ["card", "Card", <HiCreditCard />], ["net", "Banking", <HiIdentification />]].map(([m, l, icon]) => (
              <button key={m} onClick={() => setMethod(m)} style={{
                flex: 1, padding: "9px 6px", borderRadius: 10, border: `1.5px solid ${method === m ? theme.orange : theme.border}`,
                background: method === m ? theme.orangePale : theme.white, cursor: "pointer", fontSize: 11,
                fontFamily: "'Nunito', sans-serif", fontWeight: 700, color: method === m ? theme.orangeDark : theme.textMid,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
              }}>{icon} {l}</button>
            ))}
          </div>

          <Btn onClick={handleTopup} size="lg" style={{ width: "100%", marginTop: 14 }} disabled={topping}>
            {topping ? "Processing…" : `Add ₹${amount}`}
          </Btn>
        </Card>

        <h2 style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>Transactions</h2>
        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 8 }}>
          {state.transactions.slice().reverse().map(tx => (
            <Card key={tx.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
                    background: tx.type === "credit" ? "#DCFCE7" : "#FEE2E2", fontSize: 16,
                    color: tx.type === "credit" ? theme.green : theme.red,
                  }}>{tx.type === "credit" ? <HiArrowDown /> : <HiArrowUp />}</div>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 13 }}>{tx.label}</p>
                    <p style={{ fontSize: 11, color: theme.gray }}>{tx.date}</p>
                  </div>
                </div>
                <p style={{ fontWeight: 800, color: tx.type === "credit" ? theme.green : theme.red, fontSize: 14 }}>
                  {tx.type === "credit" ? "+" : "−"}₹{tx.amount}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function ConsumerProfile({ state, onTopup, toast, onLogout }) {
  const [subTab, setSubTab] = useState("wallet");

  return (
    <div className="slide-up" style={{ padding: "0 0 100px" }}>
      <Header title="My Profile" subtitle="Manage your account" emoji={<HiUser />} />
      <div style={{ padding: "0 16px" }}>
        <Card style={{ marginBottom: 16, textAlign: "center", padding: "20px" }}>
          <div style={{ fontSize: 48, marginBottom: 8, color: theme.orange }}><HiUserCircle /></div>
          <h2 style={{ fontWeight: 800, fontSize: 20, fontFamily: "'Sora', sans-serif" }}>Priya</h2>
          <p style={{ fontSize: 13, color: theme.textMid, marginBottom: 12 }}>+91 98765 43210</p>
          <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
            <Btn variant="danger" size="sm" onClick={onLogout}>Sign Out</Btn>
          </div>
        </Card>

        <div style={{ display: "flex", gap: 8, marginBottom: 16, background: theme.orangePale, padding: 4, borderRadius: 12 }}>
          {["wallet", "deliveries"].map(t => (
            <button key={t} onClick={() => setSubTab(t)}
              style={{
                flex: 1, padding: "9px 0", borderRadius: 9, border: "none", cursor: "pointer",
                fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 13,
                background: subTab === t ? `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})` : "transparent",
                color: subTab === t ? "#fff" : theme.textMid, transition: "all 0.2s",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}>
              {t === "wallet" ? <><HiCreditCard /> Wallet</> : <><HiArchiveBox /> Orders</>}
            </button>
          ))}
        </div>

        {subTab === "wallet" ? (
          <div className="fade-in">
            <Card style={{ marginBottom: 16, background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`, border: "none" }}>
              <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 11, fontWeight: 600, marginBottom: 2 }}>TOTAL BALANCE</p>
              <p style={{ color: "#fff", fontSize: 32, fontWeight: 800, fontFamily: "'Sora', sans-serif" }}>₹{state.wallet}</p>
            </Card>
            <ConsumerWallet state={state} onTopup={onTopup} toast={toast} hideHeader />
          </div>
        ) : (
          <div className="fade-in">
            <ConsumerDeliveries state={state} hideHeader />
          </div>
        )}
      </div>
    </div>
  );
}

function ConsumerApp({ onLogout }) {
  const [tab, setTab] = useState("home");
  const [state, setState] = useState(INIT_STATE.consumer);
  const { show, Toasts } = useToast();

  const handleOrder = ({ farmer, qty, shift, amount, deposit }) => {
    const newOrder = { id: `ORD-${String(state.orders.length + 1).padStart(3, "0")}`, farmer, qty, shift, status: "pending", amount, date: "Apr 22" };
    setState(s => ({
      ...s,
      wallet: s.wallet - amount,
      orders: [...s.orders, newOrder],
      transactions: [...s.transactions, { id: Date.now(), type: "debit", label: `Order #${newOrder.id}`, amount, date: "Apr 22" }],
    }));
    setTab("profile");
  };

  const handleTopup = (amount, method) => {
    setState(s => ({
      ...s,
      wallet: s.wallet + amount,
      transactions: [...s.transactions, { id: Date.now(), type: "credit", label: `Top-up via ${method.toUpperCase()}`, amount, date: "Apr 22" }],
    }));
  };

  const handleReview = (bottleId, rating, text) => {
    setState(s => ({ ...s, reviews: { ...s.reviews, [bottleId]: { rating, text } } }));
  };

  const tabs = [
    { id: "home", icon: <HiHome />, label: "Home" },
    { id: "order", icon: <HiShoppingCart />, label: "Order" },
    { id: "scan", icon: <HiQrCode />, label: "Scan QR" },
    { id: "profile", icon: <HiUser />, label: "Profile" },
  ];

  const handleAction = (action) => {
    const map = { order: "order", scan: "scan", wallet: "profile", deliveries: "profile" };
    if (map[action]) setTab(map[action]);
  };

  return (
    <div className="app-container" style={{ background: theme.cream, position: "relative" }}>
      <Toasts />
      {tab === "home" && <ConsumerHome state={state} onAction={handleAction} />}
      {tab === "order" && <ConsumerOrder state={state} onOrder={handleOrder} toast={show} />}
      {tab === "scan" && <ConsumerScan state={state} onReview={handleReview} toast={show} />}
      {tab === "profile" && <ConsumerProfile state={state} onTopup={handleTopup} toast={show} onLogout={onLogout} />}
      <BottomNav tabs={tabs} active={tab} setActive={setTab} />
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// FARMER APP
// ════════════════════════════════════════════════════════════════════════════════

function FarmerHome({ state, onLogSupply, toast }) {
  const [litres, setLitres] = useState(15);
  const [shift, setShift] = useState("morning");

  const ratePerL = 40;
  const earn = (litres * ratePerL).toFixed(0);

  const handleLog = () => {
    onLogSupply({ litres, shift, amount: Number(earn) });
    toast(`Supply logged! ₹${earn} added for ${litres}L`);
  };

  const avgRating = state.reviews.length ? (state.reviews.reduce((a, r) => a + r.rating, 0) / state.reviews.length).toFixed(1) : "—";

  return (
    <div className="slide-up" style={{ padding: "0 0 100px" }}>
      <div style={{ background: `linear-gradient(135deg, ${theme.orange}, ${theme.orangeDark})`, padding: "24px 20px 30px", borderRadius: "0 0 28px 28px" }}>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>Welcome back,</p>
        <h1 style={{ color: "#fff", fontSize: 22, fontWeight: 800, fontFamily: "'Sora', sans-serif", display: "flex", alignItems: "center", gap: 8 }}>
          Raju Patel <HiUserCircle />
        </h1>
        <div style={{ background: "rgba(255,255,255,0.18)", borderRadius: 16, padding: "14px 18px", marginTop: 14 }}>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 11, fontWeight: 600 }}>TODAY'S EARNINGS</p>
          <p style={{ color: "#fff", fontSize: 32, fontWeight: 800, fontFamily: "'Sora', sans-serif" }}>₹{state.earnings}</p>
        </div>
      </div>

      <div style={{ padding: "0 16px", marginTop: 14 }}>
        <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 14 }}>
          {[
            { label: "Supplies", value: state.supplyLog.length, icon: <FaGlassWhiskey /> },
            { label: "Avg Rating", value: avgRating, icon: <HiStar /> },
            { label: "Vet Status", value: "Active", icon: <HiCheckCircle /> },
          ].map(k => (
            <Card key={k.label} style={{ textAlign: "center", padding: "12px 8px" }}>
              <div style={{ fontSize: 20, marginBottom: 4, color: theme.orange }}>{k.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: theme.orangeDark }}>{k.value}</div>
              <div style={{ fontSize: 10, color: theme.gray, fontWeight: 600 }}>{k.label}</div>
            </Card>
          ))}
        </div>

        <Card style={{ marginBottom: 12 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: theme.textLight, marginBottom: 12 }}>LOG SUPPLY</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
            {["morning", "evening"].map(s => (
              <button key={s} onClick={() => setShift(s)} style={{
                flex: 1, padding: "9px", borderRadius: 10, border: `1.5px solid ${shift === s ? theme.orange : theme.border}`,
                background: shift === s ? theme.orangePale : theme.white, fontFamily: "'Nunito', sans-serif",
                fontWeight: 700, fontSize: 12, color: shift === s ? theme.orangeDark : theme.textMid, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}>{s === "morning" ? <><HiSun /> Morning</> : <><HiMoon /> Evening</>}</button>
            ))}
          </div>

          <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: 11, fontWeight: 700, color: theme.textLight, display: "block", marginBottom: 4 }}>LITRES</label>
              <div style={{ display: "flex", alignItems: "center", gap: 6, background: theme.orangePale, borderRadius: 10, padding: "4px 8px" }}>
                <button onClick={() => setLitres(Math.max(1, litres - 1))} style={{ border: "none", background: "none", fontSize: 18, cursor: "pointer", color: theme.orange }}>−</button>
                <span style={{ flex: 1, textAlign: "center", fontWeight: 800, fontSize: 16 }}>{litres}</span>
                <button onClick={() => setLitres(Math.min(50, litres + 1))} style={{ border: "none", background: "none", fontSize: 18, cursor: "pointer", color: theme.orange }}>+</button>
              </div>
            </div>
          </div>

          <div style={{ background: theme.orangePale, borderRadius: 10, padding: "10px 14px", marginBottom: 10, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: theme.textMid }}>Estimated earnings</span>
            <span style={{ fontSize: 16, fontWeight: 800, color: theme.orangeDark }}>₹{earn}</span>
          </div>
          <Btn onClick={handleLog} style={{ width: "100%" }}>Log Supply</Btn>
        </Card>

        <div className="grid-2 grid-lg-3" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 10 }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Today's Supply</p>
            {state.supplyLog.filter(s => s.date === "Apr 22").map(s => (
              <Card key={s.id} style={{ marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                      {s.shift === "morning" ? <HiSun /> : <HiMoon />} {s.shift} · {s.litres}L
                    </p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontWeight: 800, color: theme.orangeDark }}>₹{s.amount}</p>
                    <Badge color={s.paid ? "green" : "amber"}>{s.paid ? "Paid" : "Pending"}</Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div>
            <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Recent Reviews</p>
            {state.reviews.slice(-2).map(r => (
              <Card key={r.id} style={{ marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontWeight: 700, fontSize: 13 }}>{r.user}</span>
                  <div style={{ display: "flex", gap: 2, color: theme.amber }}>
                    {Array(r.rating).fill().map((_, i) => <HiStar key={i} />)}
                  </div>
                </div>
                <p style={{ fontSize: 12, color: theme.textMid }}>{r.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FarmerHistory({ state }) {
  const [filter, setFilter] = useState("all");
  const filtered = state.supplyLog.filter(s => filter === "all" || s.shift === filter || (filter === "paid" && s.paid) || (filter === "unpaid" && !s.paid)).reverse();

  return (
    <div className="slide-up" style={{ padding: "0 0 100px" }}>
      <Header title="Supply History" subtitle={`${state.supplyLog.length} entries`} emoji={<HiClipboardDocumentList />} />
      <div style={{ padding: "0 16px" }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
          {[["all", "All"], ["morning", "Morning", <HiSun />], ["evening", "Evening", <HiMoon />], ["paid", "Paid", <HiCheckCircle />], ["unpaid", "Unpaid", <HiExclamationCircle />]].map(([f, l, icon]) => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "7px 12px", borderRadius: 20, border: `1.5px solid ${filter === f ? theme.orange : theme.border}`,
              background: filter === f ? theme.orange : theme.white, color: filter === f ? "#fff" : theme.textMid,
              fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "'Nunito', sans-serif",
              display: "flex", alignItems: "center", gap: 4,
            }}>{icon} {l}</button>
          ))}
        </div>

        <div className="grid-2 grid-lg-3" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 10 }}>
          {filtered.map(s => (
            <Card key={s.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                    {s.date} · {s.shift === "morning" ? <HiSun /> : <HiMoon />}
                  </p>
                  <p style={{ fontSize: 12, color: theme.textMid }}>{s.litres}L</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontWeight: 800, color: theme.orangeDark, fontSize: 15 }}>₹{s.amount}</p>
                  <Badge color={s.paid ? "green" : "amber"}>{s.paid ? "Paid" : "Pending"}</Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function FarmerRatings({ state }) {
  const all = state.reviews;
  const avg = all.length ? (all.reduce((a, r) => a + r.rating, 0) / all.length).toFixed(1) : 0;
  const counts = [5, 4, 3, 2, 1].map(s => ({ star: s, count: all.filter(r => r.rating === s).length }));
  const max = Math.max(...counts.map(c => c.count), 1);

  return (
    <div className="slide-up" style={{ padding: "0 0 100px" }}>
      <Header title="My Ratings" subtitle={`${all.length} reviews`} emoji={<HiStar />} />
      <div style={{ padding: "0 16px" }}>
        <Card style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 14 }}>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: 44, fontWeight: 800, color: theme.orange, fontFamily: "'Sora', sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
                {avg} <HiStar size={24} />
              </p>
              <p style={{ fontSize: 11, color: theme.textMid }}>out of 5</p>
            </div>
            <div style={{ flex: 1 }}>
              {counts.map(c => (
                <div key={c.star} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
                  <span style={{ fontSize: 11, width: 12 }}>{c.star}</span>
                  <div style={{ flex: 1, background: theme.border, borderRadius: 4, height: 8 }}>
                    <div style={{ width: `${(c.count / max) * 100}%`, height: "100%", background: theme.orange, borderRadius: 4, transition: "width 0.6s ease" }} />
                  </div>
                  <span style={{ fontSize: 11, color: theme.gray, width: 16 }}>{c.count}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {all.slice().reverse().map(r => (
          <Card key={r.id} style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontWeight: 700, fontSize: 13 }}>{r.user}</span>
              <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                <div style={{ display: "flex", gap: 1, color: theme.amber, fontSize: 12 }}>
                  {Array(r.rating).fill().map((_, i) => <HiStar key={i} />)}
                </div>
                <span style={{ fontSize: 11, color: theme.gray }}>{r.date}</span>
              </div>
            </div>
            <p style={{ fontSize: 12, color: theme.textMid }}>{r.text}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function FarmerProfile({ state, onToggleNotif, onLogout }) {
  return (
    <div className="slide-up" style={{ padding: "0 0 100px" }}>
      <Header title="My Profile" emoji={<HiUser />} />
      <div style={{ padding: "0 16px" }}>
        <Card style={{ marginBottom: 12, textAlign: "center", padding: "24px" }}>
          <div style={{ fontSize: 56, color: theme.orange, display: "flex", justifyContent: "center" }}><HiUserCircle /></div>
          <h2 style={{ fontWeight: 800, fontSize: 20, fontFamily: "'Sora', sans-serif", marginTop: 8 }}>Raju Patel</h2>
          <p style={{ fontSize: 13, color: theme.textMid }}>Anand, Gujarat</p>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 10 }}>
            <Badge color="green">Verified Farmer</Badge>
            <Badge color="orange">4.8 Rating</Badge>
          </div>
        </Card>

        <Card style={{ marginBottom: 12 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: theme.textLight, marginBottom: 10 }}>BANK ACCOUNT</p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ fontWeight: 700 }}>State Bank of India</p>
              <p style={{ fontSize: 12, color: theme.textMid }}>A/C ••••7823 · IFSC: SBIN00234</p>
            </div>
            {state.bankLinked && <Badge color="green">✓ Linked</Badge>}
          </div>
        </Card>

        <Card style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ fontWeight: 700 }}>Notifications</p>
              <p style={{ fontSize: 12, color: theme.textMid }}>Order alerts & payment updates</p>
            </div>
            <button onClick={onToggleNotif} style={{
              width: 50, height: 28, borderRadius: 14, border: "none", cursor: "pointer",
              background: state.notifications ? theme.orange : "#D1D5DB", position: "relative", transition: "all 0.3s",
            }}>
              <div style={{
                width: 22, height: 22, borderRadius: "50%", background: "#fff",
                position: "absolute", top: 3, transition: "all 0.3s",
                left: state.notifications ? 25 : 3, boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
              }} />
            </button>
          </div>
        </Card>

        <Card style={{ marginBottom: 12 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: theme.textLight, marginBottom: 8 }}>VET CERTIFICATE</p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ fontWeight: 700 }}>Valid until Dec 2028</p>
              <p style={{ fontSize: 12, color: theme.textMid }}>Issued by Animal Husbandry Dept.</p>
            </div>
            <Badge color="green">Active</Badge>
          </div>
        </Card>

        <Btn variant="danger" onClick={onLogout} style={{ width: "100%", marginTop: 4 }}>Sign Out</Btn>
      </div>
    </div>
  );
}

function FarmerApp({ onLogout }) {
  const [tab, setTab] = useState("home");
  const [state, setState] = useState(INIT_STATE.farmer);
  const { show, Toasts } = useToast();

  const handleLogSupply = ({ litres, shift, amount }) => {
    const newEntry = { id: Date.now(), date: "Apr 22", shift, litres, amount, paid: false };
    setState(s => ({ ...s, earnings: s.earnings + amount, supplyLog: [...s.supplyLog, newEntry] }));
  };

  const toggleNotif = () => setState(s => ({ ...s, notifications: !s.notifications }));

  const tabs = [
    { id: "home", icon: <HiHome />, label: "Home" },
    { id: "history", icon: <HiClipboardDocumentList />, label: "History" },
    { id: "ratings", icon: <HiStar />, label: "Ratings" },
    { id: "profile", icon: <HiUser />, label: "Profile" },
  ];

  return (
    <div className="app-container" style={{ background: theme.cream }}>
      <Toasts />
      {tab === "home" && <FarmerHome state={state} onLogSupply={handleLogSupply} toast={show} />}
      {tab === "history" && <FarmerHistory state={state} />}
      {tab === "ratings" && <FarmerRatings state={state} />}
      {tab === "profile" && <FarmerProfile state={state} onToggleNotif={toggleNotif} onLogout={onLogout} />}
      <BottomNav tabs={tabs} active={tab} setActive={setTab} />
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [role, setRole] = useState(null);

  return (
    <>
      <style>{css}</style>
      {!role && <LoginScreen onLogin={setRole} />}
      {role === "consumer" && <ConsumerApp onLogout={() => setRole(null)} />}
      {role === "farmer" && <FarmerApp onLogout={() => setRole(null)} />}
    </>
  );
}
