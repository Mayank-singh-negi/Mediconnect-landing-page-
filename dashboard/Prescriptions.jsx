import React, { useState } from "react";
import {
  Home, CalendarDays, Pill, FolderHeart, Bell, User,
  Stethoscope, Clock, Sun, Moon, Sunrise, Utensils, ChevronDown, ChevronUp, CalendarClock
} from "lucide-react";

// ---- Design tokens (same system across all MediConnect screens) ----
const c = {
  page: "#F4F6F4",
  surface: "#FFFFFF",
  primary: "#145C54",
  primaryLight: "#E1F0EC",
  sage: "#6E9C87",
  sageLight: "#EAF2ED",
  amber: "#C97D2E",
  amberLight: "#FBEEE0",
  text: "#1B2420",
  textMuted: "#6B7770",
  border: "#E4E9E5",
};

const fontDisplay = "'Fraunces', Georgia, serif";
const fontBody = "'Inter', system-ui, sans-serif";
const fontMono = "'IBM Plex Mono', monospace";

const navItems = [
  { icon: Home, label: "Overview" },
  { icon: CalendarDays, label: "Appointments" },
  { icon: Pill, label: "Prescriptions", active: true },
  { icon: FolderHeart, label: "Health records" },
  { icon: Bell, label: "Reminders" },
  { icon: User, label: "Profile" },
];

const timingIcon = { Morning: Sunrise, Afternoon: Sun, Night: Moon };

const prescriptions = [
  {
    doctor: "Dr. Ananya Sharma",
    spec: "Cardiology",
    date: "3 Aug 2026",
    followUp: "17 Aug 2026",
    notes: "Continue monitoring blood pressure daily. Reduce salt intake.",
    medicines: [
      { name: "Metformin", dosage: "500 mg", timing: ["Morning", "Afternoon"], food: "After food", duration: "30 days" },
      { name: "Amlodipine", dosage: "5 mg", timing: ["Morning"], food: "Before food", duration: "30 days" },
    ],
  },
  {
    doctor: "Dr. Priya Verma",
    spec: "Dermatology",
    date: "10 Apr 2026",
    followUp: null,
    notes: "Avoid direct sun exposure for two weeks. Use sunscreen SPF 50.",
    medicines: [
      { name: "Cetirizine", dosage: "10 mg", timing: ["Night"], food: "After food", duration: "10 days" },
    ],
  },
  {
    doctor: "Dr. Kunal Mehta",
    spec: "General",
    date: "9 Sep 2025",
    followUp: null,
    notes: "Rest advised. Plenty of fluids.",
    medicines: [
      { name: "Paracetamol", dosage: "650 mg", timing: ["Morning", "Afternoon", "Night"], food: "After food", duration: "5 days" },
      { name: "Vitamin C", dosage: "500 mg", timing: ["Morning"], food: "After food", duration: "5 days" },
    ],
  },
];

function NavItem({ icon: Icon, label, active }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => window.dispatchEvent(new CustomEvent("mediconnect:dashboard-nav", { detail: label }))}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          window.dispatchEvent(new CustomEvent("mediconnect:dashboard-nav", { detail: label }));
        }
      }}
      style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "10px 14px", borderRadius: 10, cursor: "pointer",
        background: active ? c.primaryLight : "transparent",
        color: active ? c.primary : c.textMuted,
        fontWeight: active ? 600 : 500, fontSize: 14, marginBottom: 4,
      }}
    >
      <Icon size={18} strokeWidth={1.8} />
      <span>{label}</span>
    </div>
  );
}

function Card({ children, style }) {
  return (
    <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 16, padding: 20, ...style }}>
      {children}
    </div>
  );
}

function PrescriptionCard({ p, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Card style={{ marginBottom: 16 }}>
      <div
        onClick={() => setOpen(!open)}
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: c.primaryLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Stethoscope size={17} color={c.primary} />
          </div>
          <div>
            <p style={{ margin: 0, fontSize: 14.5, fontWeight: 600 }}>{p.doctor}</p>
            <p style={{ margin: "2px 0 0", fontSize: 12.5, color: c.textMuted }}>{p.spec} · {p.date}</p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 12, color: c.textMuted, fontFamily: fontMono }}>{p.medicines.length} medicines</span>
          {open ? <ChevronUp size={16} color={c.textMuted} /> : <ChevronDown size={16} color={c.textMuted} />}
        </div>
      </div>

      {open && (
        <div style={{ marginTop: 18, paddingTop: 18, borderTop: `1px solid ${c.border}` }}>
          {p.medicines.map((m, i) => (
            <div
              key={i}
              style={{
                display: "flex", alignItems: "center", gap: 14,
                padding: "12px 14px", borderRadius: 12, background: c.page,
                marginBottom: i < p.medicines.length - 1 ? 10 : 0,
              }}
            >
              <div style={{ width: 34, height: 34, borderRadius: 9, background: c.sageLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Pill size={15} color={c.sage} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                  <p style={{ margin: 0, fontSize: 13.5, fontWeight: 600 }}>{m.name}</p>
                  <span style={{ fontSize: 12, color: c.textMuted, fontFamily: fontMono }}>{m.dosage}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 5, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    {m.timing.map((t) => {
                      const TIcon = timingIcon[t];
                      return <TIcon key={t} size={13} color={c.amber} />;
                    })}
                    <span style={{ fontSize: 11.5, color: c.textMuted, marginLeft: 2 }}>{m.timing.join(", ")}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <Utensils size={12} color={c.textMuted} />
                    <span style={{ fontSize: 11.5, color: c.textMuted }}>{m.food}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <Clock size={12} color={c.textMuted} />
                    <span style={{ fontSize: 11.5, color: c.textMuted }}>{m.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div style={{ marginTop: 14, padding: "12px 14px", borderRadius: 12, background: c.amberLight }}>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: c.amber, marginBottom: 3 }}>Doctor's notes</p>
            <p style={{ margin: 0, fontSize: 12.5, color: c.text, lineHeight: 1.5 }}>{p.notes}</p>
          </div>

          {p.followUp && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}>
              <CalendarClock size={14} color={c.primary} />
              <span style={{ fontSize: 12.5, color: c.text }}>
                Follow-up on <strong style={{ fontFamily: fontMono, fontWeight: 600 }}>{p.followUp}</strong>
              </span>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

export default function Prescriptions() {
  return (
    <div style={{ display: "flex", minHeight: 780, background: c.page, fontFamily: fontBody, color: c.text }}>
      {/* Sidebar */}
      <div style={{ width: 232, padding: "28px 16px", borderRight: `1px solid ${c.border}`, background: c.surface, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 10px", marginBottom: 32 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: c.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Stethoscope size={17} color="#fff" strokeWidth={2} />
          </div>
          <span style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 19, letterSpacing: -0.3 }}>MediConnect</span>
        </div>
        <div style={{ flex: 1 }}>
          {navItems.map((item) => <NavItem key={item.label} {...item} />)}
        </div>
        <div style={{ marginTop: 20, padding: 14, borderRadius: 12, background: c.sageLight }}>
          <p style={{ margin: 0, fontSize: 12.5, color: c.text, lineHeight: 1.5 }}>
            Next follow-up: <strong>17 Aug 2026</strong>
          </p>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "32px 40px", maxWidth: 920 }}>
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontFamily: fontDisplay, fontSize: 26, fontWeight: 600, margin: 0, letterSpacing: -0.3 }}>
            Prescriptions
          </h1>
          <p style={{ margin: "4px 0 0", color: c.textMuted, fontSize: 13.5 }}>
            Structured records from every doctor you've visited on MediConnect.
          </p>
        </div>

        {prescriptions.map((p, i) => (
          <PrescriptionCard key={i} p={p} defaultOpen={i === 0} />
        ))}
      </div>
    </div>
  );
}
