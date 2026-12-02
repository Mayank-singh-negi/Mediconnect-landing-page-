import React, { useState } from "react";
import {
  Home, CalendarDays, Pill, FolderHeart, Bell, User,
  Search, Upload, FileText, FlaskConical, Scan, ClipboardList, X, Filter
} from "lucide-react";

// ---- Design tokens (same system as PatientDashboard) ----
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
  { icon: FolderHeart, label: "Health records", active: true },
  { icon: Bell, label: "Reminders" },
  { icon: User, label: "Profile" },
];

const typeIcons = {
  "Lab report": FlaskConical,
  "Prescription": Pill,
  "Scan": Scan,
  "Discharge summary": ClipboardList,
  "Other": FileText,
};

const records = [
  { title: "HbA1c blood test", type: "Lab report", condition: "Diabetes", date: "3 Aug 2026", doctor: "Dr. Ananya Sharma", source: "MediConnect" },
  { title: "Right knee X-Ray", type: "Scan", condition: "Orthopedic", date: "22 Jun 2026", doctor: "Dr. Rakesh Bisht (external)", source: "Self-uploaded" },
  { title: "Skin allergy prescription", type: "Prescription", condition: "Dermatology", date: "10 Apr 2026", doctor: "Dr. Priya Verma", source: "MediConnect" },
  { title: "Discharge summary — appendix surgery", type: "Discharge summary", condition: "Surgery", date: "2 Feb 2026", doctor: "City Hospital", source: "Self-uploaded" },
  { title: "Lipid profile report", type: "Lab report", condition: "Cardiology", date: "18 Dec 2025", doctor: "Dr. Ananya Sharma", source: "MediConnect" },
  { title: "Chest X-Ray, viral fever", type: "Scan", condition: "General", date: "9 Sep 2025", doctor: "Dr. Kunal Mehta (external)", source: "Self-uploaded" },
];

const conditions = ["All", "Diabetes", "Orthopedic", "Dermatology", "Surgery", "Cardiology", "General"];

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

export default function HealthRecordsVault() {
  const [filter, setFilter] = useState("All");
  const [showUpload, setShowUpload] = useState(false);

  const filtered = filter === "All" ? records : records.filter((r) => r.condition === filter);

  return (
    <div style={{ display: "flex", minHeight: 760, background: c.page, fontFamily: fontBody, color: c.text }}>
      {/* Sidebar */}
      <div style={{ width: 232, padding: "28px 16px", borderRight: `1px solid ${c.border}`, background: c.surface, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 10px", marginBottom: 32 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: c.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <FolderHeart size={16} color="#fff" strokeWidth={2} />
          </div>
          <span style={{ fontFamily: fontDisplay, fontWeight: 600, fontSize: 19, letterSpacing: -0.3 }}>MediConnect</span>
        </div>
        <div style={{ flex: 1 }}>
          {navItems.map((item) => <NavItem key={item.label} {...item} />)}
        </div>
        <div style={{ marginTop: 20, padding: 14, borderRadius: 12, background: c.sageLight }}>
          <p style={{ margin: 0, fontSize: 12.5, color: c.text, lineHeight: 1.5 }}>
            <strong>{records.length}</strong> records across <strong>{conditions.length - 1}</strong> conditions.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "32px 40px", maxWidth: 920 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <div>
            <h1 style={{ fontFamily: fontDisplay, fontSize: 26, fontWeight: 600, margin: 0, letterSpacing: -0.3 }}>
              Health records
            </h1>
            <p style={{ margin: "4px 0 0", color: c.textMuted, fontSize: 13.5 }}>
              Every report and prescription, from any doctor, in one timeline.
            </p>
          </div>
          <button
            onClick={() => setShowUpload(true)}
            style={{
              display: "flex", alignItems: "center", gap: 8, padding: "10px 16px",
              background: c.primary, color: "#fff", border: "none", borderRadius: 10,
              fontSize: 13.5, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
            }}
          >
            <Upload size={15} /> Upload report
          </button>
        </div>

        {/* Filter chips */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 22, flexWrap: "wrap" }}>
          <Filter size={14} color={c.textMuted} />
          {conditions.map((cond) => (
            <button
              key={cond}
              onClick={() => setFilter(cond)}
              style={{
                padding: "6px 14px", borderRadius: 999, fontSize: 12.5, fontWeight: 500,
                cursor: "pointer", border: `1px solid ${filter === cond ? c.primary : c.border}`,
                background: filter === cond ? c.primaryLight : c.surface,
                color: filter === cond ? c.primary : c.textMuted,
              }}
            >
              {cond}
            </button>
          ))}
        </div>

        {/* Timeline of records */}
        <div style={{ position: "relative", paddingLeft: 28 }}>
          <div style={{ position: "absolute", left: 5, top: 6, bottom: 6, width: 1.5, background: c.border }} />
          {filtered.map((rec, i) => {
            const Icon = typeIcons[rec.type] || FileText;
            return (
              <div key={i} style={{ position: "relative", marginBottom: 16 }}>
                <div
                  style={{
                    position: "absolute", left: -28, top: 22, width: 11, height: 11, borderRadius: "50%",
                    background: rec.source === "MediConnect" ? c.primary : c.sage,
                    border: `2px solid ${c.surface}`, boxShadow: `0 0 0 1px ${rec.source === "MediConnect" ? c.primary : c.sage}`,
                  }}
                />
                <Card style={{ padding: 16 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: c.amberLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon size={17} color={c.amber} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                        <p style={{ margin: 0, fontSize: 14.5, fontWeight: 600 }}>{rec.title}</p>
                        <span style={{ fontSize: 11, fontFamily: fontMono, color: c.textMuted, whiteSpace: "nowrap", marginTop: 2 }}>{rec.date}</span>
                      </div>
                      <p style={{ margin: "4px 0 0", fontSize: 12.5, color: c.textMuted }}>
                        {rec.condition} · {rec.doctor}
                      </p>
                      <span
                        style={{
                          display: "inline-block", marginTop: 8, padding: "3px 10px", borderRadius: 999,
                          fontSize: 11, fontWeight: 500,
                          background: rec.source === "MediConnect" ? c.primaryLight : c.sageLight,
                          color: rec.source === "MediConnect" ? c.primary : c.sage,
                        }}
                      >
                        {rec.source}
                      </span>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>

      {/* Upload modal */}
      {showUpload && (
        <div
          style={{
            position: "absolute", inset: 0, background: "rgba(27,36,32,0.45)",
            display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10,
          }}
        >
          <div style={{ background: c.surface, borderRadius: 16, padding: 24, width: 380, border: `1px solid ${c.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <p style={{ margin: 0, fontFamily: fontDisplay, fontSize: 18, fontWeight: 600 }}>Upload a report</p>
              <X size={18} color={c.textMuted} style={{ cursor: "pointer" }} onClick={() => setShowUpload(false)} />
            </div>
            <div
              style={{
                border: `1.5px dashed ${c.border}`, borderRadius: 12, padding: "28px 16px",
                textAlign: "center", marginBottom: 16, background: c.page,
              }}
            >
              <Upload size={22} color={c.sage} style={{ marginBottom: 8 }} />
              <p style={{ margin: 0, fontSize: 13, color: c.textMuted }}>Drag a file here, or click to browse</p>
            </div>
            <p style={{ margin: "0 0 6px", fontSize: 12, fontWeight: 600, color: c.textMuted }}>Condition / disease type</p>
            <div style={{ padding: "9px 12px", borderRadius: 10, border: `1px solid ${c.border}`, fontSize: 13, color: c.textMuted, marginBottom: 12 }}>
              e.g. Diabetes, Skin, Orthopedic
            </div>
            <p style={{ margin: "0 0 6px", fontSize: 12, fontWeight: 600, color: c.textMuted }}>Doctor or hospital (optional)</p>
            <div style={{ padding: "9px 12px", borderRadius: 10, border: `1px solid ${c.border}`, fontSize: 13, color: c.textMuted, marginBottom: 18 }}>
              If known
            </div>
            <button
              style={{
                width: "100%", padding: "11px 0", background: c.primary, color: "#fff",
                border: "none", borderRadius: 10, fontSize: 13.5, fontWeight: 600, cursor: "pointer",
              }}
            >
              Save to my records
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
