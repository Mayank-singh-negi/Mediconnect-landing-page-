import React, { useState } from "react";
import {
  Home, CalendarDays, Pill, FolderHeart, Bell, User,
  Stethoscope, Phone, Droplet, Cake, Users, Eye, Mail, MessageSquare,
  ShieldCheck, LogOut, Edit2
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
  { icon: Bell, label: "Reminders" },
  { icon: User, label: "Profile", active: true },
];

const personalInfo = [
  { icon: Cake, label: "Date of birth", value: "14 Mar 1998" },
  { icon: Droplet, label: "Blood group", value: "O+" },
  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
  { icon: Users, label: "Emergency contact", value: "+91 91234 56780" },
];

const notifPrefs = [
  { icon: Mail, label: "Email notifications", desc: "Appointment confirmations and receipts", on: true },
  { icon: MessageSquare, label: "SMS reminders", desc: "Medicine and follow-up alerts", on: true },
  { icon: Bell, label: "Push notifications", desc: "Real-time updates in the app", on: false },
];

const accessLog = [
  { doctor: "Dr. Ananya Sharma", action: "Viewed your health records", time: "2 days ago" },
  { doctor: "Dr. Priya Verma", action: "Viewed your prescription history", time: "3 months ago" },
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

function Toggle({ on }) {
  const [checked, setChecked] = useState(on);
  return (
    <div
      onClick={() => setChecked(!checked)}
      style={{
        width: 40, height: 23, borderRadius: 999, cursor: "pointer", padding: 2,
        background: checked ? c.primary : c.border, display: "flex",
        justifyContent: checked ? "flex-end" : "flex-start", transition: "background 0.15s",
      }}
    >
      <div style={{ width: 19, height: 19, borderRadius: "50%", background: "#fff" }} />
    </div>
  );
}

export default function Profile({ user, onLogout }) {
  const fullName = user?.fullName || user?.email?.split("@")[0] || "Patient";
  const info = personalInfo.map((item) => {
    if (item.label === "Date of birth") return { ...item, value: user?.dob || "Not provided" };
    if (item.label === "Phone") return { ...item, value: user?.phone || "Not provided" };
    return item;
  });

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
        <div
          role="button"
          tabIndex={0}
          onClick={onLogout}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onLogout?.();
            }
          }}
          style={{
            display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
            borderRadius: 10, cursor: "pointer", color: c.amber,
          }}
        >
          <LogOut size={17} strokeWidth={1.8} />
          <span style={{ fontSize: 13.5, fontWeight: 500 }}>Log out</span>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "32px 40px", maxWidth: 920 }}>
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontFamily: fontDisplay, fontSize: 26, fontWeight: 600, margin: 0, letterSpacing: -0.3 }}>
            Profile
          </h1>
          <p style={{ margin: "4px 0 0", color: c.textMuted, fontSize: 13.5 }}>
            Your personal details, notification preferences, and privacy.
          </p>
        </div>

        {/* Identity card */}
        <Card style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 64, height: 64, borderRadius: "50%", background: c.primary, color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: fontDisplay, fontWeight: 600, fontSize: 24, flexShrink: 0,
              }}
            >
              M
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontSize: 18, fontWeight: 600, fontFamily: fontDisplay }}>{fullName}</p>
              <p style={{ margin: "2px 0 0", fontSize: 13, color: c.textMuted }}>{user?.email || ""}</p>
            </div>
            <button
              style={{
                display: "flex", alignItems: "center", gap: 6, padding: "8px 14px",
                borderRadius: 9, border: `1px solid ${c.border}`, background: c.surface,
                fontSize: 12.5, fontWeight: 500, cursor: "pointer", color: c.text,
              }}
            >
              <Edit2 size={13} /> Edit
            </button>
          </div>
        </Card>

        {/* Personal info */}
        <p style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 600, color: c.textMuted, textTransform: "uppercase", letterSpacing: 0.6 }}>
          Personal information
        </p>
        <Card style={{ marginBottom: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {info.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 9, background: c.sageLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={15} color={c.sage} />
                  </div>
                  <div>
                    <p style={{ margin: 0, fontSize: 11.5, color: c.textMuted }}>{item.label}</p>
                    <p style={{ margin: "1px 0 0", fontSize: 13.5, fontWeight: 500, fontFamily: fontMono }}>{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Notification preferences */}
        <p style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 600, color: c.textMuted, textTransform: "uppercase", letterSpacing: 0.6 }}>
          Notification preferences
        </p>
        <Card style={{ marginBottom: 20 }}>
          {notifPrefs.map((n, i) => {
            const Icon = n.icon;
            return (
              <div
                key={i}
                style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "11px 0",
                  borderTop: i > 0 ? `1px solid ${c.border}` : "none",
                }}
              >
                <div style={{ width: 34, height: 34, borderRadius: 9, background: c.primaryLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={15} color={c.primary} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontSize: 13.5, fontWeight: 500 }}>{n.label}</p>
                  <p style={{ margin: "1px 0 0", fontSize: 11.5, color: c.textMuted }}>{n.desc}</p>
                </div>
                <Toggle on={n.on} />
              </div>
            );
          })}
        </Card>

        {/* Access log (privacy/consent) */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "0 0 12px" }}>
          <ShieldCheck size={14} color={c.textMuted} />
          <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: c.textMuted, textTransform: "uppercase", letterSpacing: 0.6 }}>
            Who viewed your records
          </p>
        </div>
        <Card>
          {accessLog.map((log, i) => (
            <div
              key={i}
              style={{
                display: "flex", alignItems: "center", gap: 12, padding: "10px 0",
                borderTop: i > 0 ? `1px solid ${c.border}` : "none",
              }}
            >
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: c.amberLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Eye size={14} color={c.amber} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 500 }}>{log.doctor}</p>
                <p style={{ margin: "1px 0 0", fontSize: 11.5, color: c.textMuted }}>{log.action}</p>
              </div>
              <span style={{ fontSize: 11.5, color: c.textMuted, fontFamily: fontMono }}>{log.time}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
