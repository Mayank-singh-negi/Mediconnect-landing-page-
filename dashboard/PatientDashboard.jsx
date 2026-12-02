import React, { useState } from "react";
import {
  Home, CalendarDays, Pill, FolderHeart, Bell, User,
  Search, Plus, Upload, ChevronRight, Check, Stethoscope, Clock
} from "lucide-react";

// ---- Design tokens ----
const c = {
  page: "#F4F6F4",
  surface: "#FFFFFF",
  primary: "#145C54",      // clinical teal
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
  { icon: Home, label: "Overview", active: true },
  { icon: CalendarDays, label: "Appointments" },
  { icon: Pill, label: "Prescriptions" },
  { icon: FolderHeart, label: "Health records" },
  { icon: Bell, label: "Reminders" },
  { icon: User, label: "Profile" },
];

const todayEvents = [
  { time: "8:00 AM", label: "Metformin 500mg", type: "medicine" },
  { time: "11:30 AM", label: "Dr. Sharma — Cardiology", type: "appointment" },
  { time: "2:00 PM", label: "Metformin 500mg", type: "medicine" },
  { time: "9:00 PM", label: "Vitamin D3", type: "medicine" },
];

const reminders = [
  { name: "Metformin 500mg", detail: "After breakfast", done: true },
  { name: "Metformin 500mg", detail: "After lunch", done: false },
  { name: "Vitamin D3", detail: "After dinner", done: false },
];

const records = [
  { title: "Blood test report", tag: "Diabetes", date: "3 Aug 2026", source: "MediConnect" },
  { title: "X-Ray, right knee", tag: "Orthopedic", date: "22 Jun 2026", source: "Self-uploaded" },
  { title: "Prescription — Dr. Verma", tag: "Skin", date: "10 Apr 2026", source: "MediConnect" },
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
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 14px",
        borderRadius: 10,
        cursor: "pointer",
        background: active ? c.primaryLight : "transparent",
        color: active ? c.primary : c.textMuted,
        fontWeight: active ? 600 : 500,
        fontSize: 14,
        marginBottom: 4,
      }}
    >
      <Icon size={18} strokeWidth={1.8} />
      <span>{label}</span>
    </div>
  );
}

function Card({ children, style }) {
  return (
    <div
      style={{
        background: c.surface,
        border: `1px solid ${c.border}`,
        borderRadius: 16,
        padding: 20,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export default function PatientDashboard({ user }) {
  const [checked, setChecked] = useState(reminders.map((r) => r.done));

  return (
    <div
      style={{
        display: "flex",
        minHeight: 720,
        background: c.page,
        fontFamily: fontBody,
        color: c.text,
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: 232,
          padding: "28px 16px",
          borderRight: `1px solid ${c.border}`,
          background: c.surface,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 10px", marginBottom: 32 }}>
          <div
            style={{
              width: 32, height: 32, borderRadius: 9,
              background: c.primary, display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <Stethoscope size={17} color="#fff" strokeWidth={2} />
          </div>
          <span style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 19, letterSpacing: -0.3 }}>
            MediConnect
          </span>
        </div>

        <div style={{ flex: 1 }}>
          {navItems.map((item) => (
            <NavItem key={item.label} {...item} />
          ))}
        </div>

        <div
          style={{
            marginTop: 20,
            padding: 14,
            borderRadius: 12,
            background: c.sageLight,
          }}
        >
          <p style={{ margin: 0, fontSize: 12.5, color: c.text, lineHeight: 1.5 }}>
            Your next follow-up is in <strong>9 days</strong>.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "32px 40px", maxWidth: 920 }}>
        {/* Top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
          <div>
            <h1 style={{ fontFamily: fontDisplay, fontSize: 28, fontWeight: 600, margin: 0, letterSpacing: -0.3 }}>
              Namaste, {user?.fullName || user?.email?.split("@")[0] || "Patient"}
            </h1>
            <p style={{ margin: "4px 0 0", color: c.textMuted, fontSize: 14 }}>Saturday, 8 August 2026</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex", alignItems: "center", gap: 8,
                border: `1px solid ${c.border}`, borderRadius: 10,
                padding: "8px 12px", background: c.surface, width: 220,
              }}
            >
              <Search size={15} color={c.textMuted} />
              <span style={{ fontSize: 13, color: c.textMuted }}>Search doctors, records...</span>
            </div>
            <div
              style={{
                width: 38, height: 38, borderRadius: "50%",
                background: c.primary, color: "#fff", display: "flex",
                alignItems: "center", justifyContent: "center",
                fontFamily: fontDisplay, fontWeight: 600, fontSize: 15,
              }}
            >
              M
            </div>
          </div>
        </div>

        {/* Signature element: Today ribbon */}
        <Card style={{ marginBottom: 20, padding: "20px 24px" }}>
          <p style={{ margin: "0 0 18px", fontSize: 13, fontWeight: 600, color: c.textMuted, textTransform: "uppercase", letterSpacing: 0.6 }}>
            Today's timeline
          </p>
          <div style={{ display: "flex", alignItems: "flex-start", position: "relative" }}>
            <div style={{ position: "absolute", top: 6, left: 6, right: 6, height: 1.5, background: c.border }} />
            {todayEvents.map((ev, i) => (
              <div key={i} style={{ flex: 1, position: "relative", paddingRight: 8 }}>
                <div
                  style={{
                    width: 13, height: 13, borderRadius: "50%",
                    background: ev.type === "appointment" ? c.primary : c.sage,
                    border: "3px solid " + c.surface,
                    boxShadow: `0 0 0 1px ${ev.type === "appointment" ? c.primary : c.sage}`,
                    marginBottom: 12, position: "relative", zIndex: 1,
                  }}
                />
                <p style={{ margin: 0, fontSize: 11.5, fontFamily: fontMono, color: c.textMuted }}>{ev.time}</p>
                <p style={{ margin: "3px 0 0", fontSize: 13, fontWeight: 500, lineHeight: 1.3 }}>{ev.label}</p>
              </div>
            ))}
          </div>
        </Card>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 20, marginBottom: 20 }}>
          {/* Upcoming appointment */}
          <Card>
            <p style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 600, color: c.textMuted, textTransform: "uppercase", letterSpacing: 0.6 }}>
              Upcoming appointment
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 46, height: 46, borderRadius: "50%", background: c.primaryLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Stethoscope size={20} color={c.primary} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: 15.5, fontWeight: 600 }}>Dr. Ananya Sharma</p>
                <p style={{ margin: "2px 0 0", fontSize: 13, color: c.textMuted }}>Cardiology · Sunrise Clinic</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: c.primary }}>11:30 AM</p>
                <p style={{ margin: "2px 0 0", fontSize: 12, color: c.textMuted }}>Today</p>
              </div>
            </div>
            <button
              style={{
                marginTop: 16, width: "100%", padding: "10px 0",
                background: c.primary, color: "#fff", border: "none",
                borderRadius: 10, fontSize: 13.5, fontWeight: 600, cursor: "pointer",
              }}
            >
              View details
            </button>
          </Card>

          {/* Quick actions */}
          <Card style={{ display: "flex", flexDirection: "column", gap: 10, justifyContent: "center" }}>
            <button
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "12px 14px", borderRadius: 10, border: `1px solid ${c.border}`,
                background: c.page, cursor: "pointer", fontSize: 13.5, fontWeight: 500, color: c.text,
              }}
            >
              <Plus size={16} color={c.primary} /> Book appointment
            </button>
            <button
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "12px 14px", borderRadius: 10, border: `1px solid ${c.border}`,
                background: c.page, cursor: "pointer", fontSize: 13.5, fontWeight: 500, color: c.text,
              }}
            >
              <Upload size={16} color={c.sage} /> Upload report
            </button>
          </Card>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {/* Medicine reminders */}
          <Card>
            <p style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 600, color: c.textMuted, textTransform: "uppercase", letterSpacing: 0.6 }}>
              Today's medicines
            </p>
            {reminders.map((r, i) => (
              <div
                key={i}
                onClick={() => setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)))}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "10px 0", borderBottom: i < reminders.length - 1 ? `1px solid ${c.border}` : "none",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    width: 20, height: 20, borderRadius: 6,
                    border: `1.5px solid ${checked[i] ? c.sage : c.border}`,
                    background: checked[i] ? c.sage : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}
                >
                  {checked[i] && <Check size={13} color="#fff" strokeWidth={3} />}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontSize: 13.5, fontWeight: 500, textDecoration: checked[i] ? "line-through" : "none", color: checked[i] ? c.textMuted : c.text }}>
                    {r.name}
                  </p>
                  <p style={{ margin: "1px 0 0", fontSize: 12, color: c.textMuted, fontFamily: fontMono }}>{r.detail}</p>
                </div>
              </div>
            ))}
          </Card>

          {/* Recent health records */}
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: c.textMuted, textTransform: "uppercase", letterSpacing: 0.6 }}>
                Recent records
              </p>
              <ChevronRight size={15} color={c.textMuted} />
            </div>
            {records.map((rec, i) => (
              <div
                key={i}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "9px 0", borderBottom: i < records.length - 1 ? `1px solid ${c.border}` : "none",
                }}
              >
                <div style={{ width: 34, height: 34, borderRadius: 8, background: c.amberLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <FolderHeart size={15} color={c.amber} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {rec.title}
                  </p>
                  <p style={{ margin: "1px 0 0", fontSize: 11.5, color: c.textMuted }}>{rec.tag} · {rec.date}</p>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
