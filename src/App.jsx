import React, { useState, useEffect, useCallback } from "react";
import {
  ShieldAlert,
  MapPin,
  Search,
  Building2,
  Camera,
  AlertTriangle,
  Droplets,
  Lightbulb,
  Wrench,
  ChevronRight,
  X,
  Check,
  Radio,
  Navigation,
} from "lucide-react";

/* ---------------- design tokens ----------------
  base:      #12181A  (deep charcoal-slate, mining-shift dark)
  surface:   #1B2427  (panel)
  line:      #2B3538  (hairline)
  primary:   #1F6F54  (safety-green, sustainability/safe)
  primaryLo: #16332B
  alert:     #F2A93B  (hazard amber)
  danger:    #E4572E  (SOS red-orange, mining hazard-tag color)
  text:      #F2F0EA
  textDim:   #93A19E
  display font: condensed bold grotesk stack
  data font: monospace stack
--------------------------------------------------- */

const CATS = {
  light: { label: "Lighting", icon: Lightbulb, color: "#F2A93B" },
  water: { label: "Water", icon: Droplets, color: "#3BA8F2" },
  hazard: { label: "Hazard", icon: AlertTriangle, color: "#E4572E" },
  infra: { label: "Infrastructure", icon: Wrench, color: "#93A19E" },
};

const ZONES = [
  { id: "gate", name: "Main Gate", x: 50, y: 88 },
  { id: "mining", name: "Mining Eng. Block", x: 22, y: 60 },
  { id: "mech", name: "Mechanical Eng. Block", x: 40, y: 48 },
  { id: "svl", name: "SVL Building", x: 62, y: 38 },
  { id: "library", name: "Library", x: 50, y: 62 },
  { id: "male-hostel", name: "Male Hostel", x: 78, y: 68 },
  { id: "female-hostel", name: "Female Hostel", x: 18, y: 30 },
  { id: "auditorium", name: "Auditorium", x: 68, y: 20 },
  { id: "cafeteria", name: "Cafeteria", x: 42, y: 76 },
  { id: "sports", name: "Sports Complex", x: 85, y: 40 },
];

const BUILDINGS = [
  {
    name: "Mining Engineering Block",
    floors: [
      { level: "Ground Floor", rooms: [{ room: "MN 01", note: "Lecture hall, opposite main entrance" }, { room: "MN 02", note: "Tutorial room, left of stairwell" }] },
      { level: "1st Floor", rooms: [{ room: "MN 101", note: "HOD office wing" }, { room: "MN 105", note: "Drafting studio, end of corridor" }] },
    ],
  },
  {
    name: "Mechanical Engineering Block",
    floors: [
      { level: "Ground Floor", rooms: [{ room: "MC 01", note: "Workshop entrance, past the gate" }, { room: "MC 04", note: "Thermofluids lab" }] },
      { level: "2nd Floor", rooms: [{ room: "MC 201", note: "Main lecture theatre" }, { room: "MC 208", note: "Staff common room wing" }] },
    ],
  },
  {
    name: "SVL Building",
    floors: [
      { level: "Ground Floor", rooms: [{ room: "SVL 10", note: "Computer lab, right of entrance" }] },
      { level: "1st Floor", rooms: [{ room: "SVL 112", note: "Seminar room, opposite stairwell" }] },
    ],
  },
  {
    name: "Auditorium Complex",
    floors: [
      { level: "Ground Floor", rooms: [{ room: "AUD Main Hall", note: "Main assembly hall" }, { room: "AUD Annex", note: "Overflow room, side entrance" }] },
    ],
  },
];

function useStorage(key) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await window.storage.get(key, true);
        if (!cancelled) setItems(res ? JSON.parse(res.value) : []);
      } catch {
        if (!cancelled) setItems([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [key]);

  const persist = useCallback(
    async (next) => {
      setItems(next);
      try {
        const res = await window.storage.set(key, JSON.stringify(next), true);
        if (!res) setError(true);
      } catch {
        setError(true);
      }
    },
    [key]
  );

  return { items, loading, error, persist };
}

function TopNav({ tab, setTab }) {
  const tabs = [
    { id: "report", label: "Report", icon: AlertTriangle },
    { id: "sos", label: "SOS", icon: ShieldAlert },
    { id: "map", label: "Map", icon: MapPin },
    { id: "find", label: "Find Room", icon: Building2 },
  ];
  return (
    <div style={{ background: "#1B2427", borderBottom: "1px solid #2B3538" }}>
      <div style={{ padding: "18px 20px 6px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <span
            style={{
              fontFamily: "'Arial Black', system-ui, sans-serif",
              fontWeight: 900,
              fontSize: 22,
              letterSpacing: "-0.5px",
              color: "#F2F0EA",
            }}
          >
            CAMPUS<span style={{ color: "#1F6F54" }}>IQ</span>
          </span>
          <span
            style={{
              fontFamily: "ui-monospace, Consolas, monospace",
              fontSize: 10,
              color: "#93A19E",
              letterSpacing: "1px",
              textTransform: "uppercase",
            }}
          >
            UMaT · Live
          </span>
        </div>
      </div>
      <div style={{ display: "flex", padding: "0 8px" }}>
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                padding: "10px 4px 12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                cursor: "pointer",
                color: active ? "#F2A93B" : "#7C8B93",
                borderBottom: active ? "2px solid #F2A93B" : "2px solid transparent",
              }}
            >
              <Icon size={17} strokeWidth={2.2} />
              <span style={{ fontSize: 10.5, fontFamily: "ui-monospace, monospace", letterSpacing: "0.3px" }}>
                {t.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ReportTab() {
  const { items, loading, persist } = useStorage("campusiq-reports");
  const [form, setForm] = useState({ title: "", category: "light", zone: "gate", desc: "" });
  const [gps, setGps] = useState(null);
  const [locating, setLocating] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const locate = () => {
    setLocating(true);
    if (!navigator.geolocation) {
      setGps("unavailable");
      setLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGps(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`);
        setLocating(false);
      },
      () => {
        setGps("permission denied");
        setLocating(false);
      },
      { timeout: 5000 }
    );
  };

  const submit = async () => {
    if (!form.title.trim()) return;
    const entry = {
      id: Date.now(),
      ...form,
      gps,
      time: new Date().toLocaleString(),
    };
    await persist([entry, ...items]);
    setForm({ title: "", category: "light", zone: "gate", desc: "" });
    setGps(null);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2200);
  };

  return (
    <div style={{ padding: 18 }}>
      <h2 style={h2}>Report an issue</h2>
      <p style={pMuted}>Photo optional in this demo · location + category get logged instantly.</p>

      <div style={fieldWrap}>
        <label style={label}>What's wrong</label>
        <input
          style={input}
          placeholder="e.g. Streetlight out near Library"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
      </div>

      <div style={fieldWrap}>
        <label style={label}>Category</label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Object.entries(CATS).map(([key, c]) => {
            const Icon = c.icon;
            const active = form.category === key;
            return (
              <button
                key={key}
                onClick={() => setForm({ ...form, category: key })}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 12px",
                  borderRadius: 7,
                  border: active ? `1px solid ${c.color}` : "1px solid #2B3538",
                  background: active ? c.color + "22" : "transparent",
                  color: active ? c.color : "#93A19E",
                  fontSize: 12.5,
                  fontFamily: "ui-monospace, monospace",
                  cursor: "pointer",
                }}
              >
                <Icon size={13} /> {c.label}
              </button>
            );
          })}
        </div>
      </div>

      <div style={fieldWrap}>
        <label style={label}>Zone</label>
        <select style={input} value={form.zone} onChange={(e) => setForm({ ...form, zone: e.target.value })}>
          {ZONES.map((z) => (
            <option key={z.id} value={z.id}>
              {z.name}
            </option>
          ))}
        </select>
      </div>

      <div style={fieldWrap}>
        <label style={label}>Details (optional)</label>
        <textarea
          style={{ ...input, height: 60, resize: "none" }}
          placeholder="Anything responders should know"
          value={form.desc}
          onChange={(e) => setForm({ ...form, desc: e.target.value })}
        />
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        <button onClick={locate} style={ghostBtn}>
          <Navigation size={13} /> {locating ? "Locating…" : gps ? gps : "Use GPS location"}
        </button>
        <button style={ghostBtn}>
          <Camera size={13} /> Attach photo
        </button>
      </div>

      <button onClick={submit} style={primaryBtn} disabled={!form.title.trim()}>
        {submitted ? <Check size={15} /> : null} {submitted ? "Reported" : "Submit report"}
      </button>

      <div style={{ marginTop: 24 }}>
        <div style={{ ...label, marginBottom: 8 }}>
          Recent reports {loading ? "· loading…" : `· ${items.length}`}
        </div>
        {items.length === 0 && !loading && (
          <div style={pMuted}>No reports yet — be the first to flag something.</div>
        )}
        {items.slice(0, 8).map((r) => {
          const c = CATS[r.category];
          const Icon = c.icon;
          return (
            <div key={r.id} style={cardRow}>
              <div style={{ ...iconDot, background: c.color + "22", color: c.color }}>
                <Icon size={14} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, color: "#F2F0EA" }}>{r.title}</div>
                <div style={{ fontSize: 11, color: "#7C8B93", fontFamily: "ui-monospace, monospace" }}>
                  {ZONES.find((z) => z.id === r.zone)?.name} · {r.time}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SOSTab() {
  const { items, loading, persist } = useStorage("campusiq-sos");
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(null);
  const [status, setStatus] = useState(0);

  useEffect(() => {
    if (!holding) {
      setProgress(0);
      return;
    }
    const start = Date.now();
    const iv = setInterval(() => {
      const pct = Math.min(100, ((Date.now() - start) / 900) * 100);
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(iv);
        trigger();
      }
    }, 30);
    return () => clearInterval(iv);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [holding]);

  useEffect(() => {
    if (active === null) return;
    setStatus(0);
    const t1 = setTimeout(() => setStatus(1), 900);
    const t2 = setTimeout(() => setStatus(2), 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [active]);

  const trigger = async () => {
    setHolding(false);
    const entry = { id: Date.now(), time: new Date().toLocaleString(), zone: ZONES[Math.floor(Math.random() * ZONES.length)].name };
    setActive(entry);
    await persist([entry, ...items]);
  };

  const steps = ["Alert sent", "Security notified", "Responder en route"];

  return (
    <div style={{ padding: 18, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h2 style={{ ...h2, alignSelf: "flex-start" }}>Emergency SOS</h2>
      <p style={{ ...pMuted, alignSelf: "flex-start" }}>
        Press and hold 1 second to send your live location to campus security and your emergency contact.
      </p>

      <div style={{ position: "relative", width: 176, height: 176, margin: "28px 0 10px" }}>
        <svg width="176" height="176" style={{ position: "absolute", top: 0, left: 0, transform: "rotate(-90deg)" }}>
          <circle cx="88" cy="88" r="80" fill="none" stroke="#2B3538" strokeWidth="6" />
          <circle
            cx="88"
            cy="88"
            r="80"
            fill="none"
            stroke="#E4572E"
            strokeWidth="6"
            strokeDasharray={2 * Math.PI * 80}
            strokeDashoffset={2 * Math.PI * 80 * (1 - progress / 100)}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 30ms linear" }}
          />
        </svg>
        <button
          onMouseDown={() => setHolding(true)}
          onMouseUp={() => setHolding(false)}
          onMouseLeave={() => setHolding(false)}
          onTouchStart={() => setHolding(true)}
          onTouchEnd={() => setHolding(false)}
          style={{
            position: "absolute",
            inset: 14,
            borderRadius: "50%",
            border: "none",
            background: holding ? "#E4572E" : "#2A1712",
            color: "#F2F0EA",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 4,
            cursor: "pointer",
            transition: "background 150ms",
          }}
        >
          <ShieldAlert size={30} />
          <span style={{ fontSize: 11, fontFamily: "ui-monospace, monospace" }}>
            {holding ? "HOLD…" : "HOLD FOR SOS"}
          </span>
        </button>
      </div>

      {active && (
        <div style={{ width: "100%", marginTop: 20, background: "#1B2427", border: "1px solid #2B3538", borderRadius: 10, padding: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontSize: 12, fontFamily: "ui-monospace, monospace", color: "#E4572E" }}>
              <Radio size={12} style={{ display: "inline", marginRight: 5, verticalAlign: -1 }} />
              LIVE · {active.zone}
            </span>
            <button onClick={() => setActive(null)} style={{ background: "none", border: "none", color: "#7C8B93", cursor: "pointer" }}>
              <X size={14} />
            </button>
          </div>
          {steps.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0" }}>
              <div
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  background: i <= status ? "#1F6F54" : "transparent",
                  border: i <= status ? "none" : "1px solid #2B3538",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {i <= status && <Check size={10} color="#F2F0EA" />}
              </div>
              <span style={{ fontSize: 12.5, color: i <= status ? "#F2F0EA" : "#7C8B93" }}>{s}</span>
            </div>
          ))}
        </div>
      )}

      <div style={{ width: "100%", marginTop: 26 }}>
        <div style={{ ...label, marginBottom: 8 }}>Recent alerts {loading ? "· loading…" : `· ${items.length}`}</div>
        {items.length === 0 && !loading && <div style={pMuted}>No alerts logged.</div>}
        {items.slice(0, 5).map((a) => (
          <div key={a.id} style={cardRow}>
            <div style={{ ...iconDot, background: "#E4572E22", color: "#E4572E" }}>
              <ShieldAlert size={14} />
            </div>
            <div>
              <div style={{ fontSize: 13, color: "#F2F0EA" }}>{a.zone}</div>
              <div style={{ fontSize: 11, color: "#7C8B93", fontFamily: "ui-monospace, monospace" }}>{a.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MapTab() {
  const { items: reports } = useStorage("campusiq-reports");
  const { items: sos } = useStorage("campusiq-sos");
  const [selected, setSelected] = useState(null);

  const countFor = (zoneId) => reports.filter((r) => r.zone === zoneId).length;
  const hasSos = (zoneName) => sos.some((s) => s.zone === zoneName);

  return (
    <div style={{ padding: 18 }}>
      <h2 style={h2}>Live campus map</h2>
      <p style={pMuted}>Tap a zone to see what's been reported there.</p>

      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "1 / 1.05",
          background: "linear-gradient(155deg, #16332B 0%, #12181A 65%)",
          border: "1px solid #2B3538",
          borderRadius: 12,
          marginTop: 12,
          overflow: "hidden",
        }}
      >
        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }} viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M50,88 L22,60 L40,48 L50,62 L62,38 L78,68 Z" fill="none" stroke="#2B3538" strokeWidth="0.5" strokeDasharray="1,1.5" />
        </svg>
        {ZONES.map((z) => {
          const n = countFor(z.id);
          const alarm = hasSos(z.name);
          const color = alarm ? "#E4572E" : n > 1 ? "#F2A93B" : n === 1 ? "#3BA8F2" : "#1F6F54";
          return (
            <button
              key={z.id}
              onClick={() => setSelected(z)}
              style={{
                position: "absolute",
                left: `${z.x}%`,
                top: `${z.y}%`,
                transform: "translate(-50%,-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: alarm ? 16 : 11,
                  height: alarm ? 16 : 11,
                  borderRadius: "50%",
                  background: color,
                  boxShadow: `0 0 0 5px ${color}22`,
                  animation: alarm ? "pulse 1.4s infinite" : "none",
                }}
              />
              <span
                style={{
                  fontSize: 8.5,
                  color: "#F2F0EA",
                  fontFamily: "ui-monospace, monospace",
                  marginTop: 3,
                  background: "#12181Acc",
                  padding: "1px 4px",
                  borderRadius: 3,
                  whiteSpace: "nowrap",
                }}
              >
                {z.name.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </div>
      <style>{`@keyframes pulse { 0%{opacity:1} 50%{opacity:0.4} 100%{opacity:1} }`}</style>

      <div style={{ display: "flex", gap: 14, marginTop: 12, flexWrap: "wrap" }}>
        {[["#1F6F54", "Clear"], ["#3BA8F2", "1 report"], ["#F2A93B", "2+ reports"], ["#E4572E", "Active SOS"]].map(([c, l]) => (
          <div key={l} style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
            <span style={{ fontSize: 10.5, color: "#7C8B93", fontFamily: "ui-monospace, monospace" }}>{l}</span>
          </div>
        ))}
      </div>

      {selected && (
        <div style={{ marginTop: 18, background: "#1B2427", border: "1px solid #2B3538", borderRadius: 10, padding: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontSize: 13.5, color: "#F2F0EA", fontWeight: 600 }}>{selected.name}</span>
            <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: "#7C8B93", cursor: "pointer" }}>
              <X size={14} />
            </button>
          </div>
          {reports.filter((r) => r.zone === selected.id).length === 0 ? (
            <div style={pMuted}>No reports here right now.</div>
          ) : (
            reports
              .filter((r) => r.zone === selected.id)
              .map((r) => {
                const c = CATS[r.category];
                const Icon = c.icon;
                return (
                  <div key={r.id} style={cardRow}>
                    <div style={{ ...iconDot, background: c.color + "22", color: c.color }}>
                      <Icon size={14} />
                    </div>
                    <div style={{ fontSize: 13, color: "#F2F0EA" }}>{r.title}</div>
                  </div>
                );
              })
          )}
        </div>
      )}
    </div>
  );
}

function FindTab() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null);

  const filtered = BUILDINGS.map((b) => ({
    ...b,
    floors: b.floors
      .map((f) => ({ ...f, rooms: f.rooms.filter((r) => !q || r.room.toLowerCase().includes(q.toLowerCase()) || b.name.toLowerCase().includes(q.toLowerCase())) }))
      .filter((f) => f.rooms.length),
  })).filter((b) => b.floors.length);

  return (
    <div style={{ padding: 18 }}>
      <h2 style={h2}>Find a classroom</h2>
      <p style={pMuted}>Search by room code or building name.</p>

      <div style={{ position: "relative", margin: "14px 0" }}>
        <Search size={14} color="#7C8B93" style={{ position: "absolute", left: 12, top: 11 }} />
        <input
          style={{ ...input, paddingLeft: 32 }}
          placeholder="e.g. MC 201 or Mining"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {filtered.map((b) => (
        <div key={b.name} style={{ marginBottom: 10, border: "1px solid #2B3538", borderRadius: 10, overflow: "hidden" }}>
          <button
            onClick={() => setOpen(open === b.name ? null : b.name)}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 14px",
              background: "#1B2427",
              border: "none",
              cursor: "pointer",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, color: "#F2F0EA" }}>
              <Building2 size={15} color="#1F6F54" /> {b.name}
            </span>
            <ChevronRight
              size={15}
              color="#7C8B93"
              style={{ transform: open === b.name ? "rotate(90deg)" : "none", transition: "transform 150ms" }}
            />
          </button>
          {(open === b.name || q) &&
            b.floors.map((f) => (
              <div key={f.level} style={{ padding: "8px 14px 12px", background: "#12181A" }}>
                <div style={{ fontSize: 10.5, color: "#7C8B93", fontFamily: "ui-monospace, monospace", marginBottom: 6 }}>
                  {f.level}
                </div>
                {f.rooms.map((r) => (
                  <div key={r.room} style={{ display: "flex", gap: 8, padding: "5px 0" }}>
                    <MapPin size={13} color="#F2A93B" style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 13, color: "#F2F0EA" }}>{r.room}</div>
                      <div style={{ fontSize: 11.5, color: "#93A19E" }}>{r.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
        </div>
      ))}
      {filtered.length === 0 && <div style={pMuted}>No rooms match "{q}".</div>}
    </div>
  );
}

const h2 = { fontFamily: "'Arial Black', system-ui, sans-serif", fontSize: 18, color: "#F2F0EA", margin: "0 0 4px", letterSpacing: "-0.3px" };
const pMuted = { fontSize: 12.5, color: "#7C8B93", margin: "0 0 4px", lineHeight: 1.5 };
const label = { fontSize: 10.5, color: "#7C8B93", fontFamily: "ui-monospace, monospace", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6, display: "block" };
const fieldWrap = { marginBottom: 14 };
const input = { width: "100%", background: "#12181A", border: "1px solid #2B3538", borderRadius: 7, padding: "9px 11px", fontSize: 13.5, color: "#F2F0EA", boxSizing: "border-box", fontFamily: "system-ui, sans-serif" };
const ghostBtn = { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "transparent", border: "1px solid #2B3538", borderRadius: 7, padding: "9px 10px", fontSize: 11.5, color: "#93A19E", fontFamily: "ui-monospace, monospace", cursor: "pointer" };
const primaryBtn = { width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#1F6F54", border: "none", borderRadius: 8, padding: "11px", fontSize: 13.5, fontWeight: 600, color: "#F2F0EA", cursor: "pointer" };
const cardRow = { display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: "1px solid #2B3538" };
const iconDot = { width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 };

export default function CampusIQ() {
  const [tab, setTab] = useState("report");
  return (
    <div style={{ maxWidth: 420, margin: "0 auto", minHeight: "100vh", background: "#12181A", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <TopNav tab={tab} setTab={setTab} />
      {tab === "report" && <ReportTab />}
      {tab === "sos" && <SOSTab />}
      {tab === "map" && <MapTab />}
      {tab === "find" && <FindTab />}
    </div>
  );
}
