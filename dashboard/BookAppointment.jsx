import React, { useState } from "react";
import {
  Home, CalendarDays, Pill, FolderHeart, Bell, User,
  Search, Stethoscope, Star, MapPin, ChevronLeft, ChevronRight, Check
} from "lucide-react";

// ---- Design tokens (same system as PatientDashboard / HealthRecordsVault) ----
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
  { icon: CalendarDays, label: "Appointments", active: true },
  { icon: Pill, label: "Prescriptions" },
  { icon: FolderHeart, label: "Health records" },
  { icon: Bell, label: "Reminders" },
  { icon: User, label: "Profile" },
];

const specializations = ["All", "Cardiology", "Dermatology", "Orthopedic", "General", "Pediatrics"];

const doctors = [
  { name: "Dr. Ananya Sharma", spec: "Cardiology", clinic: "Sunrise Clinic, Dehradun", exp: "12 yrs", rating: 4.8 },
  { name: "Dr. Priya Verma", spec: "Dermatology", clinic: "SkinCare Centre", exp: "8 yrs", rating: 4.6 },
  { name: "Dr. Rakesh Bisht", spec: "Orthopedic", clinic: "City Hospital", exp: "15 yrs", rating: 4.9 },
  { name: "Dr. Kunal Mehta", spec: "General", clinic: "Sunrise Clinic, Dehradun", exp: "6 yrs", rating: 4.5 },
];

const dates = [
  { day: "Sat", date: 8 },
  { day: "Sun", date: 9 },
  { day: "Mon", date: 10 },
  { day: "Tue", date: 11 },
  { day: "Wed", date: 12 },
];

const slots = ["9:00 AM", "9:30 AM", "10:15 AM", "11:00 AM", "2:00 PM", "2:30 PM", "4:00 PM", "4:45 PM"];
const bookedSlots = ["9:30 AM", "2:00 PM"];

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

export default function BookAppointment() {
  const [step, setStep] = useState(1); // 1: pick doctor, 2: pick slot, 3: confirmed
  const [specFilter, setSpecFilter] = useState("All");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(8);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const filteredDoctors = specFilter === "All" ? doctors : doctors.filter((d) => d.spec === specFilter);

  const steps = [
    { n: 1, label: "Choose doctor" },
    { n: 2, label: "Pick a slot" },
    { n: 3, label: "Confirm" },
  ];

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
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: "32px 40px", maxWidth: 920 }}>
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontFamily: fontDisplay, fontSize: 26, fontWeight: 600, margin: 0, letterSpacing: -0.3 }}>
            Book an appointment
          </h1>
          <p style={{ margin: "4px 0 0", color: c.textMuted, fontSize: 13.5 }}>
            You can only book from slots your doctor has marked available.
          </p>
        </div>

        {/* Step indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 26 }}>
          {steps.map((s, i) => (
            <React.Fragment key={s.n}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 600,
                    background: step >= s.n ? c.primary : c.border,
                    color: step >= s.n ? "#fff" : c.textMuted,
                  }}
                >
                  {step > s.n ? <Check size={13} /> : s.n}
                </div>
                <span style={{ fontSize: 13, fontWeight: 500, color: step >= s.n ? c.text : c.textMuted }}>{s.label}</span>
              </div>
              {i < steps.length - 1 && <div style={{ width: 32, height: 1, background: c.border, margin: "0 4px" }} />}
            </React.Fragment>
          ))}
        </div>

        {/* Step 1: Choose doctor */}
        {step === 1 && (
          <>
            <div style={{ display: "flex", gap: 8, marginBottom: 18, flexWrap: "wrap" }}>
              {specializations.map((s) => (
                <button
                  key={s}
                  onClick={() => setSpecFilter(s)}
                  style={{
                    padding: "6px 14px", borderRadius: 999, fontSize: 12.5, fontWeight: 500, cursor: "pointer",
                    border: `1px solid ${specFilter === s ? c.primary : c.border}`,
                    background: specFilter === s ? c.primaryLight : c.surface,
                    color: specFilter === s ? c.primary : c.textMuted,
                  }}
                >
                  {s}
                </button>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {filteredDoctors.map((doc) => (
                <Card key={doc.name} style={{ cursor: "pointer" }}>
                  <div style={{ display: "flex", gap: 12 }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: c.primaryLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Stethoscope size={19} color={c.primary} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: 0, fontSize: 14.5, fontWeight: 600 }}>{doc.name}</p>
                      <p style={{ margin: "2px 0 0", fontSize: 12.5, color: c.textMuted }}>{doc.spec} · {doc.exp}</p>
                      <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
                        <MapPin size={11} color={c.textMuted} />
                        <span style={{ fontSize: 11.5, color: c.textMuted }}>{doc.clinic}</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <Star size={13} color={c.amber} fill={c.amber} />
                      <span style={{ fontSize: 12.5, fontWeight: 500 }}>{doc.rating}</span>
                    </div>
                    <button
                      onClick={() => { setSelectedDoctor(doc); setStep(2); }}
                      style={{
                        padding: "7px 16px", background: c.primary, color: "#fff", border: "none",
                        borderRadius: 8, fontSize: 12.5, fontWeight: 600, cursor: "pointer",
                      }}
                    >
                      Select
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* Step 2: Pick a slot */}
        {step === 2 && selectedDoctor && (
          <Card>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, paddingBottom: 18, borderBottom: `1px solid ${c.border}` }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: c.primaryLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Stethoscope size={17} color={c.primary} />
              </div>
              <div>
                <p style={{ margin: 0, fontSize: 14.5, fontWeight: 600 }}>{selectedDoctor.name}</p>
                <p style={{ margin: "1px 0 0", fontSize: 12.5, color: c.textMuted }}>{selectedDoctor.spec} · {selectedDoctor.clinic}</p>
              </div>
            </div>

            <p style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 600, color: c.textMuted }}>Select a date</p>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 22 }}>
              <ChevronLeft size={16} color={c.textMuted} />
              {dates.map((d) => (
                <div
                  key={d.date}
                  onClick={() => setSelectedDate(d.date)}
                  style={{
                    width: 58, padding: "10px 0", borderRadius: 12, textAlign: "center", cursor: "pointer",
                    border: `1px solid ${selectedDate === d.date ? c.primary : c.border}`,
                    background: selectedDate === d.date ? c.primaryLight : c.surface,
                  }}
                >
                  <p style={{ margin: 0, fontSize: 11, color: c.textMuted }}>{d.day}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 15, fontWeight: 600, color: selectedDate === d.date ? c.primary : c.text }}>{d.date}</p>
                </div>
              ))}
              <ChevronRight size={16} color={c.textMuted} />
            </div>

            <p style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 600, color: c.textMuted }}>Available slots</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 22 }}>
              {slots.map((s) => {
                const isBooked = bookedSlots.includes(s);
                return (
                  <button
                    key={s}
                    disabled={isBooked}
                    onClick={() => setSelectedSlot(s)}
                    style={{
                      padding: "10px 0", borderRadius: 10, fontSize: 12.5, fontWeight: 500,
                      fontFamily: fontMono, cursor: isBooked ? "not-allowed" : "pointer",
                      border: `1px solid ${selectedSlot === s ? c.primary : c.border}`,
                      background: isBooked ? c.page : selectedSlot === s ? c.primaryLight : c.surface,
                      color: isBooked ? c.textMuted : selectedSlot === s ? c.primary : c.text,
                      textDecoration: isBooked ? "line-through" : "none",
                    }}
                  >
                    {s}
                  </button>
                );
              })}
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => setStep(1)}
                style={{ padding: "10px 18px", borderRadius: 10, border: `1px solid ${c.border}`, background: c.surface, fontSize: 13, fontWeight: 500, cursor: "pointer" }}
              >
                Back
              </button>
              <button
                disabled={!selectedSlot}
                onClick={() => setStep(3)}
                style={{
                  flex: 1, padding: "10px 18px", borderRadius: 10, border: "none",
                  background: selectedSlot ? c.primary : c.border, color: selectedSlot ? "#fff" : c.textMuted,
                  fontSize: 13, fontWeight: 600, cursor: selectedSlot ? "pointer" : "not-allowed",
                }}
              >
                Continue
              </button>
            </div>
          </Card>
        )}

        {/* Step 3: Confirmed */}
        {step === 3 && selectedDoctor && selectedSlot && (
          <Card style={{ textAlign: "center", padding: "40px 32px" }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: c.sageLight, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>
              <Check size={26} color={c.sage} strokeWidth={2.5} />
            </div>
            <h2 style={{ fontFamily: fontDisplay, fontSize: 21, fontWeight: 600, margin: "0 0 6px" }}>Appointment booked</h2>
            <p style={{ margin: "0 0 22px", fontSize: 13.5, color: c.textMuted }}>
              You'll get a reminder before your visit.
            </p>
            <div style={{ background: c.page, borderRadius: 12, padding: 18, textAlign: "left", marginBottom: 22 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 12.5, color: c.textMuted }}>Doctor</span>
                <span style={{ fontSize: 12.5, fontWeight: 600 }}>{selectedDoctor.name}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 12.5, color: c.textMuted }}>Date</span>
                <span style={{ fontSize: 12.5, fontWeight: 600, fontFamily: fontMono }}>Aug {selectedDate}, 2026</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 12.5, color: c.textMuted }}>Time</span>
                <span style={{ fontSize: 12.5, fontWeight: 600, fontFamily: fontMono }}>{selectedSlot}</span>
              </div>
            </div>
            <button
              onClick={() => { setStep(1); setSelectedDoctor(null); setSelectedSlot(null); }}
              style={{ padding: "10px 20px", borderRadius: 10, border: "none", background: c.primary, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
            >
              Back to overview
            </button>
          </Card>
        )}
      </div>
    </div>
  );
}
