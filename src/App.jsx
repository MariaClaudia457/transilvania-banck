import React, { useState, useMemo } from "react";
import {
  Home, PieChart as PieIcon, Target, User, Eye, EyeOff, Menu, Plus,
  Send, Landmark, CreditCard, History, PiggyBank, RefreshCw, Download,
  MoreHorizontal, ChevronRight, ShoppingCart, Utensils, Zap, Film, Heart, Car,
  Delete, Video, X, Check, Lock, Shield as ShieldIcon, HelpCircle, ArrowRightLeft
} from "lucide-react";
import {
  PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip
} from "recharts";

const CORRECT_PIN = "200801";
const USER = { name: "Ciolan Maria Claudia", first: "Maria", initials: "CM" };
const BALANCE = 19857.53;
const CARD_LAST4 = "5495";
const CARD_FULL = "4256 71•• •••• 5495";
const EUR_RATE = 4.97;

const YELLOW = "#FFC300";
const YELLOW_DEEP = "#E6A800";
const BLACK = "#171717";
const RED = "#D64545";
const TEXT_DIM = "#7A6F4E";
const BORDER = "#F3E4AC";
const SURFACE = "#FFF8E3";
const PAGE_BG = "#F7ECC4";

const CATEGORIES = [
  { name: "Cumpărături", value: 1380, color: YELLOW_DEEP, icon: ShoppingCart },
  { name: "Transport", value: 320, color: RED, icon: Car },
  { name: "Abonamente", value: 260, color: BLACK, icon: Video },
  { name: "Altele", value: 190, color: "#C9B876", icon: Zap },
];

const MONTHLY = [
  { m: "Mar", v: 1120 }, { m: "Apr", v: 980 }, { m: "Mai", v: 1340 },
  { m: "Iun", v: 1180 }, { m: "Iul", v: 1450 }, { m: "Aug", v: 890 },
];

const TRANSACTIONS = [
  { id: 1, name: "Bolt", cat: "Transport", amount: -22.40, icon: Car, date: "10 Aug 2026" },
  { id: 2, name: "Carrefour", cat: "Cumpărături", amount: -50.00, icon: ShoppingCart, date: "6 Aug 2026" },
  { id: 3, name: "KFC", cat: "Masă", amount: -34.50, icon: Utensils, date: "5 Aug 2026" },
  { id: 4, name: "Zoom", cat: "Abonament", amount: -16.93, currency: "EUR", icon: Video, date: "1 Aug 2026" },
  { id: 5, name: "Pepco", cat: "Cumpărături", amount: -45.00, icon: ShoppingCart, date: "30 Iul 2026" },
  { id: 6, name: "Sinsay", cat: "Cumpărături", amount: -34.99, icon: ShoppingCart, date: "27 Iul 2026" },
  { id: 7, name: "KFC", cat: "Masă", amount: -28.90, icon: Utensils, date: "22 Iul 2026" },
  { id: 8, name: "Carrefour", cat: "Cumpărături", amount: -142.30, icon: ShoppingCart, date: "21 Iul 2026" },
  { id: 9, name: "Bolt", cat: "Transport", amount: -19.80, icon: Car, date: "15 Iul 2026" },
  { id: 10, name: "Bolt", cat: "Transport", amount: -27.60, icon: Car, date: "12 Iul 2026" },
  { id: 11, name: "Zoom", cat: "Abonament", amount: -16.93, currency: "EUR", icon: Video, date: "1 Iul 2026" },
  { id: 12, name: "Profi", cat: "Cumpărături", amount: -33.40, icon: ShoppingCart, date: "30 Iun 2026" },
  { id: 13, name: "Profi", cat: "Cumpărături", amount: -61.30, icon: ShoppingCart, date: "27 Iun 2026" },
  { id: 14, name: "Pepco", cat: "Cumpărături", amount: -38.50, icon: ShoppingCart, date: "24 Iun 2026" },
  { id: 15, name: "Sinsay", cat: "Cumpărături", amount: -45.90, icon: ShoppingCart, date: "18 Iun 2026" },
  { id: 16, name: "Carrefour", cat: "Cumpărături", amount: -87.60, icon: ShoppingCart, date: "9 Iun 2026" },
  { id: 17, name: "KFC", cat: "Masă", amount: -19.90, icon: Utensils, date: "3 Iun 2026" },
  { id: 18, name: "Zoom", cat: "Abonament", amount: -16.93, currency: "EUR", icon: Video, date: "1 Iun 2026" },
  { id: 19, name: "Pepco", cat: "Cumpărături", amount: -29.90, icon: ShoppingCart, date: "26 Mai 2026" },
  { id: 20, name: "Pepco", cat: "Cumpărături", amount: -31.60, icon: ShoppingCart, date: "14 Mai 2026" },
  { id: 21, name: "Pepco", cat: "Cumpărături", amount: -22.00, icon: ShoppingCart, date: "8 Mai 2026" },
  { id: 22, name: "Profi", cat: "Cumpărături", amount: -22.75, icon: ShoppingCart, date: "3 Mai 2026" },
  { id: 23, name: "Sinsay", cat: "Cumpărături", amount: -27.40, icon: ShoppingCart, date: "20 Apr 2026" },
  { id: 24, name: "Profi", cat: "Cumpărături", amount: -41.20, icon: ShoppingCart, date: "5 Apr 2026" },
];

const GOALS = [];

const fmt = (n, cur = "RON") =>
  n.toLocaleString("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " " + cur;

function Shield({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <path d="M50 6 L88 20 V48 C88 72 71 88 50 94 C29 88 12 72 12 48 V20 Z"
        fill="none" stroke={BLACK} strokeWidth="4" />
      <text x="50" y="60" textAnchor="middle" fontFamily="Poppins, sans-serif"
        fontSize="30" fill={BLACK} fontWeight="700">TB</text>
    </svg>
  );
}

function LockScreen({ onUnlock }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const press = (d) => {
    if (pin.length >= 6) return;
    const next = pin + d;
    setPin(next);
    setError(false);
    if (next.length === 6) {
      setTimeout(() => {
        if (next === CORRECT_PIN) onUnlock();
        else { setError(true); setPin(""); }
      }, 150);
    }
  };
  const del = () => setPin((p) => p.slice(0, -1));
  return (
    <div style={{
      height: "100%", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "space-between",
      background: `linear-gradient(180deg, ${YELLOW} 0%, #FFFDF5 55%)`,
      padding: "48px 24px 32px", boxSizing: "border-box"
    }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, marginTop: 20 }}>
        <div style={{ width: 60, height: 60, borderRadius: 16, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 18px rgba(0,0,0,0.08)" }}>
          <Shield size={34} />
        </div>
        <div style={{ fontFamily: "Poppins, sans-serif", color: BLACK, fontSize: 19, letterSpacing: 0.5, fontWeight: 700 }}>
          Transilvania Banck
        </div>
        <div style={{ color: "#3A3A3A", fontSize: 12.5, letterSpacing: 0.5 }}>ACCES PRIVAT</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        <div style={{ color: error ? RED : "#4A4A4A", fontSize: 13, height: 16 }}>
          {error ? "Cod incorect. Încearcă din nou." : "Introdu codul PIN"}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={{
              width: 12, height: 12, borderRadius: "50%",
              border: `1.5px solid ${error ? RED : BLACK}`,
              background: pin.length > i ? (error ? RED : BLACK) : "transparent",
              transition: "background 0.15s"
            }} />
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, width: "100%", maxWidth: 260 }}>
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"].map((d, idx) =>
          d === "" ? <div key={idx} /> : (
            <button key={idx} onClick={() => (d === "del" ? del() : press(d))} style={{
              aspectRatio: "1", borderRadius: "50%", border: "none",
              background: "#fff", color: BLACK, fontSize: 19,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "Inter, sans-serif", cursor: "pointer",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
            }}>
              {d === "del" ? <Delete size={17} color={TEXT_DIM} /> : d}
            </button>
          )
        )}
      </div>
      <div style={{ color: "#5A5240", fontSize: 11 }}>Cod demo: 200801</div>
    </div>
  );
}

function SectionTitle({ title, subtitle }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
      <span style={{ fontFamily: "Poppins, sans-serif", fontSize: 14, fontWeight: 600, color: BLACK }}>{title}</span>
      {subtitle && <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: TEXT_DIM }}>{subtitle}</span>}
    </div>
  );
}

function BankCard() {
  return (
    <div style={{
      position: "relative", width: "100%", height: 190, borderRadius: 22,
      background: `linear-gradient(135deg, #FFE27A 0%, #FFCD3C 100%)`,
      overflow: "hidden", padding: "16px 18px", boxSizing: "border-box",
      boxShadow: "0 10px 30px rgba(255,205,60,0.45)"
    }}>
      <div style={{
        position: "absolute", left: -6, top: 8, fontFamily: "Poppins, sans-serif",
        fontWeight: 800, fontSize: 150, lineHeight: 1, color: "rgba(23,23,23,0.10)",
        letterSpacing: -8, userSelect: "none"
      }}>TB</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative" }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: "rgba(255,255,255,0.55)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Shield size={18} />
        </div>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: BLACK, opacity: 0.7 }}>Classic</span>
      </div>
      <div style={{ position: "absolute", left: 18, right: 18, bottom: 16, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 13.5, color: BLACK, letterSpacing: 0.3 }}>
            {USER.name.toUpperCase()}
          </div>
          <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#3A3A3A", marginTop: 2 }}>
            •••• {CARD_LAST4}
          </div>
        </div>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 15, color: BLACK, fontStyle: "italic" }}>VISA</div>
      </div>
      <div style={{ position: "absolute", right: 18, bottom: 52, width: 20, height: 20, borderRadius: "50%", background: "#2E9E4F", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", border: "1.5px solid #fff" }} />
      </div>
    </div>
  );
}

function ActionIcon({ icon: Icon, label, badge, onClick }) {
  return (
    <button onClick={onClick} style={{
      display: "flex", flexDirection: "column", alignItems: "center", gap: 8, position: "relative",
      background: "none", border: "none", cursor: "pointer", padding: 0, font: "inherit"
    }}>
      {badge && (
        <span style={{
          position: "absolute", top: -6, right: 6, background: RED, color: "#fff",
          fontSize: 8.5, fontFamily: "Inter, sans-serif", fontWeight: 700,
          padding: "2px 5px", borderRadius: 6, letterSpacing: 0.3
        }}>{badge}</span>
      )}
      <div style={{
        width: 50, height: 50, borderRadius: 14, background: SURFACE,
        border: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        <Icon size={19} color={BLACK} strokeWidth={1.7} />
      </div>
      <div style={{ fontSize: 10.5, color: "#4A4326", fontFamily: "Inter, sans-serif", textAlign: "center", lineHeight: 1.2, maxWidth: 66 }}>{label}</div>
    </button>
  );
}

/* ---------- Input building blocks for the bottom-sheet forms ---------- */
function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 11.5, color: TEXT_DIM, fontFamily: "Inter, sans-serif", display: "block", marginBottom: 6 }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%", padding: "12px 14px", borderRadius: 12, border: `1px solid ${BORDER}`,
          background: "#fff", fontSize: 14, fontFamily: "Inter, sans-serif", color: BLACK,
          boxSizing: "border-box", outline: "none"
        }}
      />
    </div>
  );
}

function PrimaryButton({ children, onClick, disabled }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width: "100%", padding: "13px", borderRadius: 14, border: "none",
      background: disabled ? "#EAD98A" : YELLOW, color: BLACK, fontFamily: "Poppins, sans-serif",
      fontWeight: 600, fontSize: 14, cursor: disabled ? "not-allowed" : "pointer", marginTop: 4
    }}>{children}</button>
  );
}

function SuccessNote({ text }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 8, background: "#EAF7EE", border: "1px solid #BFE6CB",
      borderRadius: 12, padding: "10px 12px", marginTop: 14
    }}>
      <Check size={16} color="#2E9E4F" />
      <span style={{ fontSize: 12.5, color: "#256B39", fontFamily: "Inter, sans-serif" }}>{text}</span>
    </div>
  );
}

/* ---------- Modal (bottom sheet) content per action ---------- */
function TransferSheet() {
  const [name, setName] = useState("");
  const [sum, setSum] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <div>
      <Field label="Către (nume beneficiar)" value={name} onChange={setName} placeholder="ex: Andrei Ionescu" />
      <Field label="Sumă (RON)" value={sum} onChange={setSum} placeholder="0.00" type="number" />
      <PrimaryButton disabled={!name || !sum} onClick={() => setSent(true)}>Trimite transfer</PrimaryButton>
      {sent && <SuccessNote text={`Transfer de ${sum} RON către ${name} — trimis (demo).`} />}
    </div>
  );
}

function IbanSheet() {
  const [iban, setIban] = useState("");
  const [name, setName] = useState("");
  const [sum, setSum] = useState("");
  const [details, setDetails] = useState("");
  const [sent, setSent] = useState(false);
  const validIban = iban.replace(/\s/g, "").length >= 15;
  return (
    <div>
      <Field label="IBAN beneficiar" value={iban} onChange={(v) => setIban(v.toUpperCase())} placeholder="RO49 AAAA 1B31 0075 9384 0000" />
      <Field label="Nume beneficiar" value={name} onChange={setName} placeholder="ex: SC Exemplu SRL" />
      <Field label="Sumă (RON)" value={sum} onChange={setSum} placeholder="0.00" type="number" />
      <Field label="Detalii plată" value={details} onChange={setDetails} placeholder="ex: factură, cadou..." />
      <PrimaryButton disabled={!validIban || !name || !sum} onClick={() => setSent(true)}>Trimite prin IBAN</PrimaryButton>
      {sent && <SuccessNote text="Plata a fost trimisă spre procesare (demo)." />}
      {!validIban && iban.length > 0 && (
        <div style={{ fontSize: 11, color: RED, marginTop: 6, fontFamily: "Inter, sans-serif" }}>IBAN-ul pare incomplet.</div>
      )}
    </div>
  );
}

function CardDetailsSheet() {
  const [reveal, setReveal] = useState(false);
  const row = (label, value) => (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${BORDER}` }}>
      <span style={{ fontSize: 12.5, color: TEXT_DIM, fontFamily: "Inter, sans-serif" }}>{label}</span>
      <span style={{ fontSize: 13.5, color: BLACK, fontFamily: "Inter, sans-serif", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{value}</span>
    </div>
  );
  return (
    <div>
      {row("Titular", USER.name)}
      {row("Număr card", reveal ? CARD_FULL.replace("••", "34") : CARD_FULL)}
      {row("Expiră", reveal ? "09/29" : "••/••")}
      {row("CVV", reveal ? "482" : "•••")}
      <button onClick={() => setReveal((r) => !r)} style={{
        display: "flex", alignItems: "center", gap: 8, marginTop: 16, background: SURFACE,
        border: `1px solid ${BORDER}`, borderRadius: 12, padding: "11px 14px", width: "100%",
        fontFamily: "Inter, sans-serif", fontSize: 13, color: BLACK, cursor: "pointer"
      }}>
        {reveal ? <EyeOff size={15} /> : <Eye size={15} />}
        {reveal ? "Ascunde datele" : "Afișează datele complete"}
      </button>
    </div>
  );
}

function HistorySheet() {
  return (
    <div style={{ display: "flex", flexDirection: "column", maxHeight: 380, overflowY: "auto" }}>
      {TRANSACTIONS.map((t) => (
        <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 2px", borderBottom: `1px solid ${BORDER}` }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: SURFACE, border: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <t.icon size={14} color={BLACK} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, color: BLACK, fontFamily: "Inter, sans-serif" }}>{t.name}</div>
            <div style={{ fontSize: 10.5, color: TEXT_DIM, fontFamily: "Inter, sans-serif" }}>{t.date}</div>
          </div>
          <div style={{ fontSize: 13, fontFamily: "Inter, sans-serif", color: BLACK, whiteSpace: "nowrap" }}>
            {fmt(t.amount, t.currency || "RON")}
          </div>
        </div>
      ))}
    </div>
  );
}

function RoundUpSheet() {
  const [on, setOn] = useState(true);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0 16px" }}>
        <div style={{ maxWidth: 240 }}>
          <div style={{ fontSize: 13.5, color: BLACK, fontFamily: "Poppins, sans-serif", fontWeight: 600, marginBottom: 4 }}>Rotunjește plățile</div>
          <div style={{ fontSize: 12, color: TEXT_DIM, fontFamily: "Inter, sans-serif" }}>Diferența până la leul întreg e transferată automat în economii.</div>
        </div>
        <button onClick={() => setOn((v) => !v)} style={{
          width: 44, height: 26, borderRadius: 13, border: "none", cursor: "pointer",
          background: on ? YELLOW : BORDER, position: "relative", flexShrink: 0
        }}>
          <div style={{
            width: 20, height: 20, borderRadius: "50%", background: "#fff", position: "absolute",
            top: 3, left: on ? 21 : 3, transition: "left 0.15s", boxShadow: "0 1px 3px rgba(0,0,0,0.25)"
          }} />
        </button>
      </div>
      {on && <SuccessNote text="Round Up este activ — sumele se rotunjesc din următoarea plată." />}
    </div>
  );
}

function FxSheet() {
  const [ron, setRon] = useState("100");
  const eur = ron ? (parseFloat(ron) / EUR_RATE).toFixed(2) : "0.00";
  return (
    <div>
      <Field label="Sumă (RON)" value={ron} onChange={setRon} type="number" />
      <div style={{ display: "flex", justifyContent: "center", margin: "6px 0 14px" }}>
        <ArrowRightLeft size={16} color={TEXT_DIM} />
      </div>
      <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 12, padding: "12px 14px", marginBottom: 10 }}>
        <div style={{ fontSize: 11, color: TEXT_DIM, fontFamily: "Inter, sans-serif" }}>Echivalent</div>
        <div style={{ fontSize: 18, color: BLACK, fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>{eur} EUR</div>
      </div>
      <div style={{ fontSize: 11, color: TEXT_DIM, fontFamily: "Inter, sans-serif" }}>Curs orientativ: 1 EUR ≈ {EUR_RATE} RON</div>
    </div>
  );
}

function AddFundsSheet() {
  const [sum, setSum] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <div>
      <Field label="Sumă de adăugat (RON)" value={sum} onChange={setSum} placeholder="0.00" type="number" />
      <Field label="Sursă" value="Card extern •••• 1180" onChange={() => {}} />
      <PrimaryButton disabled={!sum} onClick={() => setSent(true)}>Adaugă bani</PrimaryButton>
      {sent && <SuccessNote text={`${sum} RON — solicitare trimisă (demo).`} />}
    </div>
  );
}

function MoreSheet({ openModal }) {
  const items = [
    { icon: Lock, label: "Blocare card", key: null },
    { icon: ShieldIcon, label: "Limite card", key: "settings" },
    { icon: RefreshCw, label: "Reînnoire abonamente", key: null },
    { icon: HelpCircle, label: "Suport", key: "support" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {items.map((it) => (
        <button key={it.label} onClick={() => it.key && openModal(it.key)} style={{
          display: "flex", alignItems: "center", gap: 12, padding: "13px 4px", borderBottom: `1px solid ${BORDER}`,
          border: "none", background: "transparent", width: "100%", cursor: "pointer", textAlign: "left"
        }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: SURFACE, border: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <it.icon size={15} color={BLACK} />
          </div>
          <span style={{ fontSize: 13.5, color: BLACK, fontFamily: "Inter, sans-serif", flex: 1 }}>{it.label}</span>
          <ChevronRight size={15} color={TEXT_DIM} />
        </button>
      ))}
    </div>
  );
}

function SettingsSheet() {
  const groups = [
    {
      title: "Profil",
      items: ["Date personale", "Schimbă numărul de telefon", "Adresă de email"],
    },
    {
      title: "Securitate",
      items: ["Schimbă codul PIN", "Autentificare biometrică", "Dispozitive conectate", "Istoric autentificări"],
    },
    {
      title: "Carduri & conturi",
      items: ["Limite tranzacții", "Plăți contactless", "Plăți online", "Conturi asociate"],
    },
    {
      title: "Preferințe",
      items: ["Notificări", "Limba aplicației", "Confidențialitate date"],
    },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {groups.map((g) => (
        <div key={g.title}>
          <div style={{ fontSize: 11, color: TEXT_DIM, fontFamily: "Inter, sans-serif", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>
            {g.title}
          </div>
          <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 14, overflow: "hidden" }}>
            {g.items.map((label, i, arr) => (
              <div key={label} style={{
                padding: "12px 14px", fontSize: 13, color: "#2E2E2E", fontFamily: "Inter, sans-serif",
                borderBottom: i < arr.length - 1 ? `1px solid ${BORDER}` : "none",
                display: "flex", justifyContent: "space-between", alignItems: "center"
              }}>{label}<ChevronRight size={14} color={TEXT_DIM} /></div>
            ))}
          </div>
        </div>
      ))}
      <button style={{
        padding: "12px", borderRadius: 12, border: `1px solid ${RED}`, background: "transparent",
        color: RED, fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer"
      }}>Deconectare</button>
    </div>
  );
}

function SupportSheet() {
  const p = { fontSize: 13, color: "#3A3A3A", fontFamily: "Inter, sans-serif", lineHeight: 1.6, marginBottom: 14 };
  return (
    <div>
      <p style={p}>
        Echipa de suport Transilvania Banck e disponibilă în fiecare zi, între 08:00 și 22:00, prin chat-ul
        din aplicație sau la numărul de telefon afișat în secțiunea „Contact". Pentru întrebări legate de
        transferuri, carduri sau funcționarea contului, chatul din aplicație este cel mai rapid mod de a primi
        un răspuns.
      </p>
      <p style={p}>
        Dacă întâmpini o problemă tehnică — o plată care nu se procesează, un sold care nu se actualizează sau
        o eroare în aplicație — descrie situația cât mai detaliat (dată, sumă, tip de operațiune) ca să putem
        investiga rapid.
      </p>
      <div style={{
        background: "#FDECEC", border: "1px solid #F3C6C6", borderRadius: 14, padding: 14, marginTop: 4
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <ShieldIcon size={16} color={RED} />
          <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 13.5, color: RED }}>
            Suspiciune de fraudă?
          </span>
        </div>
        <p style={{ fontSize: 12.5, color: "#5A2A2A", fontFamily: "Inter, sans-serif", lineHeight: 1.6, margin: 0 }}>
          Dacă observi o tranzacție pe care nu ai făcut-o, dacă cineva ți-a cerut codul PIN sau datele cardului,
          sau dacă suspectezi orice altă formă de fraudă, blochează imediat cardul din secțiunea „Mai multe" și
          scrie-ne cât mai repede la:
        </p>
        <div style={{ marginTop: 8, fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 13.5, color: BLACK }}>
          transilvaniabanck@gmail.com
        </div>
      </div>
    </div>
  );
}

const MODALS = {
  transfer: { title: "Transfer", body: TransferSheet },
  iban: { title: "Transfer prin IBAN", body: IbanSheet },
  details: { title: "Datele cardului", body: CardDetailsSheet },
  history: { title: "Istoric tranzacții", body: HistorySheet },
  roundup: { title: "Round Up", body: RoundUpSheet },
  fx: { title: "Schimb valutar", body: FxSheet },
  addfunds: { title: "Adaugă bani", body: AddFundsSheet },
  more: { title: "Mai multe", body: MoreSheet },
  settings: { title: "Setări cont", body: SettingsSheet },
  support: { title: "Suport", body: SupportSheet },
};

function BottomSheet({ modalKey, onClose, openModal }) {
  if (!modalKey) return null;
  const cfg = MODALS[modalKey];
  const Body = cfg.body;
  return (
    <div style={{
      position: "absolute", inset: 0, background: "rgba(23,23,23,0.4)",
      display: "flex", alignItems: "flex-end", zIndex: 20
    }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: "100%", maxHeight: "78%", background: "#fff", borderRadius: "24px 24px 0 0",
        padding: "18px 20px 28px", boxSizing: "border-box", overflowY: "auto",
        boxShadow: "0 -10px 30px rgba(0,0,0,0.15)"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 16, color: BLACK }}>{cfg.title}</span>
          <button onClick={onClose} style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: "50%", width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <X size={15} color={BLACK} />
          </button>
        </div>
        <Body openModal={openModal} />
      </div>
    </div>
  );
}

function HomeTab({ hideBalance, onToggleHide, openModal }) {
  const actions = [
    { icon: Send, label: "Transfer", key: "transfer" },
    { icon: Landmark, label: "Transfer prin IBAN", key: "iban" },
    { icon: CreditCard, label: "Afișează datele", key: "details" },
    { icon: History, label: "Istoric tranzacții", key: "history" },
    { icon: PiggyBank, label: "Round Up", key: "roundup" },
    { icon: RefreshCw, label: "Schimb valutar", key: "fx" },
    { icon: Download, label: "Adaugă bani", key: "addfunds" },
    { icon: MoreHorizontal, label: "Mai multe", key: "more", badge: "NOU" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div style={{ display: "flex", gap: 8 }}>
        {["Carduri", "Conturi", "Economii", "Credite"].map((t, i) => (
          <div key={t} style={{
            padding: "8px 14px", borderRadius: 20, fontSize: 12.5, fontFamily: "Inter, sans-serif",
            fontWeight: i === 0 ? 600 : 400,
            background: i === 0 ? YELLOW : "transparent",
            color: BLACK, whiteSpace: "nowrap"
          }}>{t}</div>
        ))}
        <div style={{ display: "flex", alignItems: "center" }}><ChevronRight size={16} color={TEXT_DIM} /></div>
      </div>

      <BankCard />

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 22, color: BLACK }}>
          {hideBalance ? "•••••• RON" : fmt(BALANCE)}
        </span>
        <button onClick={onToggleHide} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
          {hideBalance ? <EyeOff size={16} color={TEXT_DIM} /> : <Eye size={16} color={TEXT_DIM} />}
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", rowGap: 20, columnGap: 8 }}>
        {actions.map((a) => <ActionIcon key={a.label} {...a} onClick={() => openModal(a.key)} />)}
      </div>

      <div>
        <SectionTitle title="Tranzacții recente" subtitle="Ultimele 6" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          {TRANSACTIONS.slice(0, 6).map((t) => (
            <div key={t.id} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "11px 4px",
              borderBottom: `1px solid ${BORDER}`
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, background: SURFACE,
                border: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
              }}>
                <t.icon size={15} color={BLACK} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, color: BLACK, fontFamily: "Inter, sans-serif" }}>{t.name}</div>
                <div style={{ fontSize: 11, color: TEXT_DIM, fontFamily: "Inter, sans-serif" }}>{t.date}</div>
              </div>
              <div style={{
                fontSize: 13.5, fontFamily: "Inter, sans-serif", fontVariantNumeric: "tabular-nums",
                color: BLACK, whiteSpace: "nowrap", fontWeight: 500
              }}>
                {hideBalance ? "•••" : fmt(t.amount, t.currency || "RON")}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => openModal("addfunds")} style={{
        display: "flex", alignItems: "center", gap: 12, padding: 14, borderRadius: 16,
        background: SURFACE, border: `1px solid ${BORDER}`, cursor: "pointer", textAlign: "left"
      }}>
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: YELLOW, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Zap size={16} color={BLACK} />
        </div>
        <span style={{ fontSize: 12.5, fontFamily: "Inter, sans-serif", color: BLACK }}>
          Plătește factura direct din Transilvania Banck
        </span>
      </button>
    </div>
  );
}

function StatsTab({ hideBalance }) {
  const total = MONTHLY.reduce((s, m) => s + m.v, 0);
  const avg = Math.round(total / MONTHLY.length);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <SectionTitle title="Cheltuieli lunare" subtitle="Ultimele 6 luni" />
      <div style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, padding: "16px 8px" }}>
        <div style={{ height: 160 }}>
          <ResponsiveContainer>
            <BarChart data={MONTHLY}>
              <XAxis dataKey="m" tick={{ fill: TEXT_DIM, fontSize: 11, fontFamily: "Inter, sans-serif" }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: "rgba(255,195,0,0.15)" }}
                contentStyle={{ background: "#fff", border: `1px solid ${BORDER}`, borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: BLACK }}
                formatter={(v) => [hideBalance ? "•••" : `${v} RON`, "Cheltuit"]}
              />
              <Bar dataKey="v" radius={[5, 5, 0, 0]} fill={YELLOW} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 8, borderTop: `1px solid ${BORDER}`, paddingTop: 12 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: TEXT_DIM, fontSize: 11, fontFamily: "Inter, sans-serif" }}>Medie lunară</div>
            <div style={{ color: BLACK, fontSize: 15, fontFamily: "Inter, sans-serif", marginTop: 2, fontWeight: 600 }}>
              {hideBalance ? "•••" : `${avg} RON`}
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: TEXT_DIM, fontSize: 11, fontFamily: "Inter, sans-serif" }}>Total 6 luni</div>
            <div style={{ color: YELLOW_DEEP, fontSize: 15, fontFamily: "Inter, sans-serif", marginTop: 2, fontWeight: 600 }}>
              {hideBalance ? "•••" : `${total} RON`}
            </div>
          </div>
        </div>
      </div>
      <SectionTitle title="Pe categorii" subtitle="Luna curentă" />
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {CATEGORIES.map((c) => {
          const pct = Math.round((c.value / CATEGORIES.reduce((s, x) => s + x.value, 0)) * 100);
          return (
            <div key={c.name}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 12.5, color: "#3A3A3A", fontFamily: "Inter, sans-serif" }}>{c.name}</span>
                <span style={{ fontSize: 12.5, color: BLACK, fontFamily: "Inter, sans-serif" }}>{pct}%</span>
              </div>
              <div style={{ height: 6, borderRadius: 3, background: BORDER, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${pct}%`, background: c.color, borderRadius: 3 }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GoalsTab({ hideBalance }) {
  if (GOALS.length === 0) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", paddingTop: 60, gap: 14 }}>
        <div style={{
          width: 64, height: 64, borderRadius: "50%", background: SURFACE,
          border: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <Target size={26} color={YELLOW_DEEP} />
        </div>
        <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 15, fontWeight: 600, color: BLACK }}>
          Nu ai niciun obiectiv activ
        </div>
        <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12.5, color: TEXT_DIM, maxWidth: 240, lineHeight: 1.5 }}>
          Pornește un obiectiv de economisire — o vacanță, un fond de urgență sau orice îți propui — și urmărește progresul aici.
        </div>
        <button style={{
          marginTop: 6, padding: "12px 20px", borderRadius: 12, border: "none",
          background: YELLOW, color: BLACK, fontFamily: "Poppins, sans-serif", fontSize: 13.5, fontWeight: 600,
          display: "flex", alignItems: "center", gap: 6, cursor: "pointer"
        }}>
          <Plus size={15} /> Adaugă primul obiectiv
        </button>
      </div>
    );
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <SectionTitle title="Obiective de economisire" subtitle={`${GOALS.length} active`} />
      {GOALS.map((g) => {
        const pct = Math.min(100, Math.round((g.current / g.target) * 100));
        return (
          <div key={g.name} style={{ background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 16, padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
              <span style={{ fontSize: 14, color: BLACK, fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>{g.name}</span>
              <span style={{ fontSize: 12, color: g.color, fontFamily: "Inter, sans-serif", fontWeight: 600 }}>{pct}%</span>
            </div>
            <div style={{ height: 8, borderRadius: 4, background: BORDER, overflow: "hidden", marginBottom: 10 }}>
              <div style={{ height: "100%", width: `${pct}%`, background: g.color, borderRadius: 4 }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontFamily: "Inter, sans-serif" }}>
              <span style={{ color: "#3A3A3A" }}>{hideBalance ? "•••" : fmt(g.current)}</span>
              <span style={{ color: TEXT_DIM }}>din {hideBalance ? "•••" : fmt(g.target)}</span>
            </div>
          </div>
        );
      })}
      <button style={{
        marginTop: 4, padding: "12px", borderRadius: 12, border: `1.5px dashed ${YELLOW_DEEP}`,
        background: "transparent", color: YELLOW_DEEP, fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 6, cursor: "pointer"
      }}>
        <Plus size={15} /> Obiectiv nou
      </button>
    </div>
  );
}

function AccountTab({ openModal }) {
  const items = [
    { label: "Cardurile mele", key: "details" },
    { label: "Setări cont", key: "settings" },
    { label: "Securitate & PIN", key: "settings" },
    { label: "Suport", key: "support" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "center", paddingTop: 12 }}>
      <div style={{
        width: 76, height: 76, borderRadius: "50%", background: YELLOW,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 22, color: BLACK
      }}>{USER.initials}</div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 17, fontWeight: 600, color: BLACK }}>{USER.name}</div>
        <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: TEXT_DIM, marginTop: 2 }}>Client din 2023</div>
      </div>
      <div style={{ width: "100%", background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: 14, overflow: "hidden" }}>
        {items.map((it, i, arr) => (
          <button key={it.label} onClick={() => openModal(it.key)} style={{
            width: "100%", padding: "13px 16px", fontSize: 13.5, color: "#2E2E2E", fontFamily: "Inter, sans-serif",
            borderBottom: i < arr.length - 1 ? `1px solid ${BORDER}` : "none", border: "none",
            background: "transparent", cursor: "pointer",
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>{it.label}<ChevronRight size={15} color={TEXT_DIM} /></button>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [tab, setTab] = useState("home");
  const [hideBalance, setHideBalance] = useState(false);
  const [modal, setModal] = useState(null);

  const tabs = useMemo(() => ([
    { id: "home", label: "Acasă", icon: Home },
    { id: "stats", label: "Statistici", icon: PieIcon },
    { id: "goals", label: "Obiective", icon: Target },
    { id: "account", label: "Cont", icon: User },
  ]), []);

  return (
    <div style={{
      width: "100%", minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", background: PAGE_BG, fontFamily: "Inter, sans-serif"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        button { font-family: inherit; }
        input:focus { border-color: ${YELLOW_DEEP} !important; }
      `}</style>

      <div style={{
        width: 390, height: 812, background: "#FFFFFF", borderRadius: 40,
        border: "8px solid #1A181C", overflow: "hidden", position: "relative",
        boxShadow: "0 30px 80px rgba(0,0,0,0.3)"
      }}>
        {!unlocked ? (
          <LockScreen onUnlock={() => setUnlocked(true)} />
        ) : (
          <div style={{ height: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
            <div style={{
              padding: "18px 20px 12px", display: "flex", justifyContent: "space-between",
              alignItems: "center", borderBottom: `1px solid ${BORDER}`
            }}>
              <div style={{ position: "relative" }}>
                <Menu size={22} color={BLACK} />
                <div style={{ position: "absolute", top: -3, right: -3, width: 7, height: 7, borderRadius: "50%", background: RED }} />
              </div>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13.5, color: "#2E2E2E" }}>
                Bună, {USER.first}
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button onClick={() => setModal("addfunds")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex" }}>
                  <Plus size={20} color={BLACK} />
                </button>
                <div style={{
                  width: 30, height: 30, borderRadius: "50%", background: BLACK,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "Poppins, sans-serif", fontSize: 11, color: "#fff", fontWeight: 600
                }}>{USER.initials}</div>
              </div>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "18px 20px 90px" }}>
              {tab === "home" && <HomeTab hideBalance={hideBalance} onToggleHide={() => setHideBalance((h) => !h)} openModal={setModal} />}
              {tab === "stats" && <StatsTab hideBalance={hideBalance} />}
              {tab === "goals" && <GoalsTab hideBalance={hideBalance} />}
              {tab === "account" && <AccountTab openModal={setModal} />}
            </div>

            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              background: "rgba(255,255,255,0.95)", backdropFilter: "blur(8px)",
              borderTop: `1px solid ${BORDER}`, display: "flex", padding: "10px 12px 18px"
            }}>
              {tabs.map((t) => {
                const active = tab === t.id;
                return (
                  <button key={t.id} onClick={() => setTab(t.id)} style={{
                    flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                    background: "none", border: "none", cursor: "pointer", padding: "6px 4px",
                    borderRadius: 14
                  }}>
                    <div style={{
                      padding: active ? "5px 14px" : "0", borderRadius: 12,
                      background: active ? YELLOW : "transparent"
                    }}>
                      <t.icon size={18} color={BLACK} strokeWidth={active ? 2.2 : 1.7} />
                    </div>
                    <span style={{ fontSize: 10, fontFamily: "Inter, sans-serif", color: active ? BLACK : TEXT_DIM, fontWeight: active ? 600 : 400 }}>
                      {t.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <BottomSheet modalKey={modal} onClose={() => setModal(null)} openModal={setModal} />
          </div>
        )}
      </div>
    </div>
  );
}
