import React, { useState } from "react";
import {
  Home, CalendarDays, Pill, FolderHeart, Bell, User,
  Stethoscope, Sunrise, Sun, Moon, Check, CalendarClock, BellRing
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
  { icon: Pill, label: "Prescriptions" },
  { icon: FolderHeart, label: "Health records" },
  { icon: Bell, label: "Reminders", active: true },
  { icon: User, label: "Profile" },
];

const timeBlocks = [
  {
    label: "Morning", icon: Sunrise, time: "8:00 AM",
    items: [{ name: "Metformin", dosage: "500 mg", food: "After food" }, { name: "Amlodipine", dosage: "5 mg", food: "Before food" }],
  },
  {
    label: "Afternoon", icon: Sun, time: "2:00 PM",
    items: [{ name: "Metformin", dosage: "500 mg", food: "After food" }],
  },
  {
    label: "Night", icon: Moon, time: "9:00 PM",
    items: [{ name: "Cetirizine", dosage: "10 mg", food: "After food" }],
  },
];

const followUps = [
  { doctor: "Dr. Ananya Sharma", spec: "Cardiology", date: "17 Aug 2026", daysLeft: 9 },
  { doctor: "Dr. Priya Verma", spec: "Dermatology", date: "24 Apr 2026", daysLeft: null, past: true },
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

export default function Reminders() {
  const initialChecks = {};
  timeBlocks.forEach((b, bi) => b.items.forEach((_, ii) => (initialChecks[`${bi}-${ii}`] = bi === 0 && ii === 0)));
  const [checked, setChecked] = useState(initialChecks);

  const toggle = (key) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  const totalItems = timeBlocks.reduce((sum, b) => sum + b.items.length, 0);
  const doneItems = Object.values(checked).filter(Boolean).length;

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
            <strong>{doneItems}/{totalItems}</strong> doses taken today.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "32px 40px", maxWidth: 920 }}>
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontFamily: fontDisplay, fontSize: 26, fontWeight: 600, margin: 0, letterSpacing: -0.3 }}>
            Reminders
          </h1>
          <p style={{ margin: "4px 0 0", color: c.textMuted, fontSize: 13.5 }}>
            Today's medicines and your upcoming follow-ups.
          </p>
        </div>

        {/* Progress bar */}
        <Card style={{ marginBottom: 22, padding: "16px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <BellRing size={16} color={c.primary} />
              <span style={{ fontSize: 13.5, fontWeight: 600 }}>Today's progress</span>
            </div>
            <span style={{ fontSize: 12.5, fontFamily: fontMono, color: c.textMuted }}>{doneItems} of {totalItems}</span>
          </div>
          <div style={{ height: 6, borderRadius: 999, background: c.border, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${(doneItems / totalItems) * 100}%`, background: c.sage, borderRadius: 999 }} />
          </div>
        </Card>

        {/* Medicine reminders by time block */}
        <p style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 600, color: c.textMuted, textTransform: "uppercase", letterSpacing: 0.6 }}>
          Medicines
        </p>
        {timeBlocks.map((block, bi) => {
          const BIcon = block.icon;
          return (
            <Card key={block.label} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: c.amberLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <BIcon size={15} color={c.amber} />
                </div>
                <span style={{ fontSize: 13.5, fontWeight: 600 }}>{block.label}</span>
                <span style={{ fontSize: 12, color: c.textMuted, fontFamily: fontMono, marginLeft: "auto" }}>{block.time}</span>
              </div>
              {block.items.map((item, ii) => {
                const key = `${bi}-${ii}`;
                const isChecked = checked[key];
                return (
                  <div
                    key={key}
                    onClick={() => toggle(key)}
                    style={{
                      display: "flex", alignItems: "center", gap: 12, padding: "9px 0", cursor: "pointer",
                      borderTop: ii > 0 ? `1px solid ${c.border}` : "none",
                    }}
                  >
                    <div
                      style={{
                        width: 20, height: 20, borderRadius: 6, flexShrink: 0,
                        border: `1.5px solid ${isChecked ? c.sage : c.border}`,
                        background: isChecked ? c.sage : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >
                      {isChecked && <Check size={13} color="#fff" strokeWidth={3} />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                        <span style={{ fontSize: 13.5, fontWeight: 500, textDecoration: isChecked ? "line-through" : "none", color: isChecked ? c.textMuted : c.text }}>
                          {item.name}
                        </span>
                        <span style={{ fontSize: 11.5, color: c.textMuted, fontFamily: fontMono }}>{item.dosage}</span>
                      </div>
                      <span style={{ fontSize: 11.5, color: c.textMuted }}>{item.food}</span>
                    </div>
                  </div>
                );
              })}
            </Card>
          );
        })}

        {/* Follow-up reminders */}
        <p style={{ margin: "22px 0 12px", fontSize: 13, fontWeight: 600, color: c.textMuted, textTransform: "uppercase", letterSpacing: 0.6 }}>
          Follow-ups
        </p>
        {followUps.map((f, i) => (
          <Card key={i} style={{ marginBottom: 10, opacity: f.past ? 0.55 : 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: c.primaryLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <CalendarClock size={17} color={c.primary} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: 13.5, fontWeight: 600 }}>{f.doctor}</p>
                <p style={{ margin: "1px 0 0", fontSize: 12, color: c.textMuted }}>{f.spec} · {f.date}</p>
              </div>
              {!f.past && (
                <span style={{ fontSize: 11.5, fontWeight: 600, color: c.primary, background: c.primaryLight, padding: "4px 10px", borderRadius: 999 }}>
                  In {f.daysLeft} days
                </span>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
