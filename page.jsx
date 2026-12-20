 "use client";
import { useMemo, useState } from "react";
import { useLifeLink } from "../context/LifeLinkContext";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const navItems = [
  ["overview", "Overview", "⌂"], ["register", "Register Donor", "＋"],
  ["find", "Find Donors", "⌕"], ["emergency", "Emergency Request", "⚑"],
  ["requests", "Manage Requests", "▤"], ["profile", "About / Profile", "◎"]
];

function Field({ label, children }) {
  return <label className="field"><span>{label}</span>{children}</label>;
}
function Stat({ label, value, note, icon }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><b>{icon}</b></div><strong>{value}</strong><small>{note}</small></div>;
}
function DonorCard({ donor, onToggle, onDelete }) {
  return <article className="donor-card">
    <div className="donor-head"><div className="avatar">{donor.name?.[0]?.toUpperCase() || "D"}</div><div><h3>{donor.name}</h3><p>{donor.city}</p></div><span className="blood">{donor.bloodGroup}</span></div>
    <div className="donor-meta"><span>☎ {donor.phone}</span><span className={donor.available ? "available" : "unavailable"}>{donor.available ? "● Available" : "● Unavailable"}</span></div>
    <div className="card-actions"><button className="btn btn-light" onClick={() => onToggle(donor)}>{donor.available ? "Mark unavailable" : "Mark available"}</button><button className="btn btn-danger-outline" onClick={() => onDelete(donor.id)}>Delete</button></div>
  </article>;
}
function RequestCard({ item, onComplete, onDelete }) {
  return <article className="request-card"><div className="request-title"><div><span className="eyebrow">BLOOD REQUEST</span><h3>{item.patient}</h3></div><span className={"status " + (item.status === "Completed" ? "done" : "open")}>{item.status}</span></div><div className="request-grid"><p><b>{item.bloodGroup}</b><small>Blood group</small></p><p><b>{item.units}</b><small>Units needed</small></p><p><b>{item.urgency}</b><small>Urgency</small></p></div><p className="muted">⌖ {item.hospital}, {item.city}</p><div className="card-actions">{item.status !== "Completed" && <button className="btn btn-primary" onClick={() => onComplete(item.id)}>Mark completed</button>}<button className="btn btn-danger-outline" onClick={() => onDelete(item.id)}>Delete</button></div></article>;
}

export default function Home() {
  const { donors, requests, addDonor, updateDonor, deleteDonor, addRequest, updateRequest, deleteRequest } = useLifeLink();
  const [page, setPage] = useState("overview");
  const [query, setQuery] = useState("");
  const [filterGroup, setFilterGroup] = useState("All");
  const [filterCity, setFilterCity] = useState("");
  const [notice, setNotice] = useState("");
  const [aiResult, setAiResult] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [donorForm, setDonorForm] = useState({ name: "", bloodGroup: "O+", city: "", phone: "", age: "", available: true });
  const [requestForm, setRequestForm] = useState({ patient: "", bloodGroup: "O+", units: "1", hospital: "", city: "", urgency: "High" });

  const filteredDonors = useMemo(() => donors.filter((d) =>
    (filterGroup === "All" || d.bloodGroup === filterGroup) &&
    (!filterCity || d.city.toLowerCase().includes(filterCity.toLowerCase())) &&
    (!query || `${d.name} ${d.city} ${d.bloodGroup}`.toLowerCase().includes(query.toLowerCase()))
  ), [donors, filterGroup, filterCity, query]);

  function message(text) {
    setNotice(text);
    setTimeout(() => setNotice(""), 3500);
  }
  function submitDonor(e) {
    e.preventDefault();
    if (!donorForm.name.trim() || !donorForm.city.trim() || !donorForm.phone.trim()) return message("Please complete all required donor details.");
    addDonor({ ...donorForm, age: Number(donorForm.age || 0) });
    setDonorForm({ name: "", bloodGroup: "O+", city: "", phone: "", age: "", available: true });
    message("Donor registered successfully!");
    setPage("find");
  }
  function submitRequest(e) {
    e.preventDefault();
    if (!requestForm.patient.trim() || !requestForm.hospital.trim() || !requestForm.city.trim()) return message("Please complete all required request details.");
    addRequest({ ...requestForm, units: Number(requestForm.units), status: "Open" });
    setRequestForm({ patient: "", bloodGroup: "O+", units: "1", hospital: "", city: "", urgency: "High" });
    message("Emergency request created.");
    setPage("requests");
  }
  async function runAI() {
    setAiLoading(true); setAiResult("");
    try {
      const response = await fetch("/api/match", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bloodGroup: requestForm.bloodGroup, city: requestForm.city, urgency: requestForm.urgency, donors })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "AI matching failed.");
      if (data.mode === "basic") {
        const names = data.recommendations.map((r) => {
          const d = donors.find((x) => x.id === r.id);
          return d ? `• ${d.name} — ${d.bloodGroup}, ${d.city}. ${r.reason}` : "";
        }).filter(Boolean).join("\n");
        setAiResult(data.message + "\n\n" + (names || "No available donor records found."));
      } else setAiResult(data.explanation);
    } catch (error) {
      setAiResult(error.message || "Could not connect to AI. Check your API key and internet connection.");
    } finally { setAiLoading(false); }
  }

  const openRequests = requests.filter((r) => r.status !== "Completed").length;
  const availableDonors = donors.filter((d) => d.available).length;

  return <main className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">♥</span><div><b>LifeLink<span> AI</span></b><small>DONOR NETWORK</small></div></div>
      <div className="side-label">WORKSPACE</div>
      <nav>{navItems.map(([id, label, icon]) => <button key={id} onClick={() => { setPage(id); setNotice(""); }} className={page === id ? "nav-link active" : "nav-link"}><span>{icon}</span>{label}{id === "requests" && openRequests > 0 && <i>{openRequests}</i>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-icon">?</div><b>Need help?</b><p>Contact your local blood bank for verified medical guidance.</p><small>LifeLink AI · Student project</small></div>
    </aside>

    <section className="main-area">
      <header className="topbar"><div><span className="live-dot"></span><span>Community donor network</span></div><div className="top-right"><span className="today">MILESTONE 2 PROJECT</span><div className="user-mini">S</div></div></header>
      <div className="content">
        {notice && <div className="toast">✓ {notice}</div>}
        {page === "overview" && <>
          <div className="welcome-row"><div><span className="eyebrow">LIFELINK OVERVIEW</span><h1>Every donation brings <em>hope.</em></h1><p className="subtitle">Coordinate donors and emergency blood requests in one place.</p></div><button className="btn btn-primary" onClick={() => setPage("register")}>＋ Register a donor</button></div>
          <div className="hero-panel"><div><span className="hero-kicker">TOGETHER, WE CAN SAVE LIVES</span><h2>Be someone's<br/>reason to smile.</h2><p>Connect with available donors in your community and make every second count.</p><button className="btn btn-white" onClick={() => setPage("find")}>Find a donor <span>→</span></button></div><div className="hero-heart">♥<small>GIVE BLOOD<br/>GIVE LIFE</small></div></div>
          <div className="section-heading"><div><h2>Network at a glance</h2><p>Live statistics from the current demo records.</p></div><span className="soft-pill">● Updated locally</span></div>
          <div className="stats-grid"><Stat label="Total donors" value={donors.length} note="Registered profiles" icon="♙"/><Stat label="Available donors" value={availableDonors} note="Marked available" icon="♥"/><Stat label="Open requests" value={openRequests} note="Need attention" icon="⚑"/><Stat label="Completed requests" value={requests.length-openRequests} note="Marked completed" icon="✓"/></div>
          <div className="two-columns"><div className="panel"><div className="panel-heading"><div><h3>Recent donors</h3><p>People ready to help</p></div><button className="text-btn" onClick={() => setPage("find")}>View all →</button></div>{donors.slice(0,4).map((d) => <div className="mini-row" key={d.id}><div className="mini-avatar">{d.name[0]}</div><div className="mini-info"><b>{d.name}</b><small>{d.city}</small></div><span className="blood small-blood">{d.bloodGroup}</span></div>)}</div><div className="panel"><div className="panel-heading"><div><h3>Urgent requests</h3><p>Requests awaiting support</p></div><button className="text-btn" onClick={() => setPage("requests")}>View all →</button></div>{requests.filter(r=>r.status==="Open").slice(0,3).map(r=><div className="urgent-row" key={r.id}><span className="urgent-icon">!</span><div><b>{r.bloodGroup} blood needed</b><small>{r.hospital} · {r.city}</small></div><span className="urgency">{r.urgency}</span></div>)}{openRequests===0&&<p className="empty-inline">No open requests right now.</p>}</div></div>
        </>}

        {page === "register" && <><div className="page-heading"><span className="eyebrow">JOIN THE NETWORK</span><h1>Register as a donor</h1><p className="subtitle">Add your details so people in your community can find you.</p></div><div className="form-layout"><form className="panel form-panel" onSubmit={submitDonor}><h2>Donor information</h2><p className="form-intro">Fields marked * are required.</p><div className="form-grid"><Field label="Full name *"><input required value={donorForm.name} onChange={e=>setDonorForm({...donorForm,name:e.target.value})} placeholder="Enter full name"/></Field><Field label="Blood group *"><select value={donorForm.bloodGroup} onChange={e=>setDonorForm({...donorForm,bloodGroup:e.target.value})}>{bloodGroups.map(g=><option key={g}>{g}</option>)}</select></Field><Field label="City / Location *"><input required value={donorForm.city} onChange={e=>setDonorForm({...donorForm,city:e.target.value})} placeholder="e.g. Mangalore"/></Field><Field label="Phone number *"><input required type="tel" pattern="[0-9+() -]{8,15}" value={donorForm.phone} onChange={e=>setDonorForm({...donorForm,phone:e.target.value})} placeholder="Contact number"/></Field><Field label="Age"><input type="number" min="18" max="65" value={donorForm.age} onChange={e=>setDonorForm({...donorForm,age:e.target.value})} placeholder="18 or above"/></Field><Field label="Availability"><select value={String(donorForm.available)} onChange={e=>setDonorForm({...donorForm,available:e.target.value==="true"})}><option value="true">Available</option><option value="false">Not available</option></select></Field></div><div className="notice-box">Please share only accurate information. Donor eligibility and medical suitability must be checked by healthcare professionals.</div><button className="btn btn-primary submit-btn">Save donor details →</button></form><aside className="side-note"><div className="note-heart">♥</div><h3>Your one donation can make a difference.</h3><p>Keep your availability updated. A hospital or blood bank must verify donor eligibility before donation.</p></aside></div></>}

        {page === "find" && <><div className="page-heading"><span className="eyebrow">COMMUNITY DIRECTORY</span><h1>Find blood donors</h1><p className="subtitle">Search registered profiles by name, blood group or city.</p></div><div className="filter-bar"><input className="search-input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="⌕  Search name, city or blood group..."/><select value={filterGroup} onChange={e=>setFilterGroup(e.target.value)}><option>All</option>{bloodGroups.map(g=><option key={g}>{g}</option>)}</select><input value={filterCity} onChange={e=>setFilterCity(e.target.value)} placeholder="Filter by city"/></div><div className="results-line"><b>{filteredDonors.length} donor profiles</b><span>Always confirm availability directly.</span></div><div className="donor-grid">{filteredDonors.map(d=><DonorCard key={d.id} donor={d} onToggle={x=>updateDonor(x.id,{available:!x.available})} onDelete={deleteDonor}/>)}</div>{filteredDonors.length===0&&<div className="empty-state">No donors match your search. Try a different blood group or city.</div>}</>}

        {page === "emergency" && <><div className="page-heading"><span className="eyebrow">URGENT SUPPORT</span><h1>Create an emergency request</h1><p className="subtitle">Share the request details to coordinate with potential donors.</p></div><div className="form-layout"><form className="panel form-panel" onSubmit={submitRequest}><h2>Emergency details</h2><div className="form-grid"><Field label="Patient / Request name *"><input required value={requestForm.patient} onChange={e=>setRequestForm({...requestForm,patient:e.target.value})} placeholder="Enter patient name or initials"/></Field><Field label="Required blood group *"><select value={requestForm.bloodGroup} onChange={e=>setRequestForm({...requestForm,bloodGroup:e.target.value})}>{bloodGroups.map(g=><option key={g}>{g}</option>)}</select></Field><Field label="Units required"><input type="number" min="1" max="20" value={requestForm.units} onChange={e=>setRequestForm({...requestForm,units:e.target.value})}/></Field><Field label="Urgency"><select value={requestForm.urgency} onChange={e=>setRequestForm({...requestForm,urgency:e.target.value})}><option>Critical</option><option>High</option><option>Normal</option></select></Field><Field label="Hospital / Blood bank *"><input required value={requestForm.hospital} onChange={e=>setRequestForm({...requestForm,hospital:e.target.value})} placeholder="Hospital name"/></Field><Field label="City *"><input required value={requestForm.city} onChange={e=>setRequestForm({...requestForm,city:e.target.value})} placeholder="City"/></Field></div><button className="btn btn-primary submit-btn">Create request →</button></form><aside className="side-note warning-note"><div className="note-heart">!</div><h3>Medical emergency?</h3><p>Contact emergency services and the hospital blood bank immediately. This student demo is not an emergency medical service and cannot guarantee blood availability.</p></aside></div></>}

        {page === "requests" && <><div className="page-heading"><span className="eyebrow">REQUEST CENTRE</span><h1>Manage requests</h1><p className="subtitle">Track, complete or remove blood requests.</p></div><div className="request-toolbar"><div><b>{openRequests} open requests</b><span> · {requests.length} total</span></div><button className="btn btn-primary" onClick={()=>setPage("emergency")}>＋ New request</button></div><div className="request-grid-cards">{requests.map(r=><RequestCard key={r.id} item={r} onComplete={id=>updateRequest(id,{status:"Completed"})} onDelete={deleteRequest}/>)}</div>{requests.length===0&&<div className="empty-state">No requests yet. Create an emergency request to get started.</div>}</>}

        {page === "profile" && <><div className="page-heading"><span className="eyebrow">PROJECT INFORMATION</span><h1>About LifeLink AI</h1><p className="subtitle">A student-built web application for community blood donation coordination.</p></div><div className="about-grid"><div className="panel about-panel"><div className="about-logo">♥</div><h2>LifeLink AI</h2><p>LifeLink AI aims to make blood donor coordination easier by bringing donor registration, search and emergency requests into one responsive application. Its AI-assisted feature provides a readable summary of available donor records to support coordination.</p><h3>Project objectives</h3><ul><li>Maintain donor profiles and availability.</li><li>Search donors by blood group and location.</li><li>Create and manage emergency blood requests.</li><li>Use AI to summarize possible donor leads.</li><li>Provide a responsive and accessible interface.</li></ul></div><div className="panel about-panel"><h3>Technology stack</h3>{["Next.js App Router","React functional components","Tailwind CSS + custom responsive CSS","React Context API and Hooks","REST API using Fetch","Google Gemini API (optional key)","Browser localStorage for demo persistence"].map(x=><div className="tech-row" key={x}><span>✓</span>{x}</div>)}<div className="notice-box">Demo note: sample donor records are fictional. Do not use this prototype to make clinical decisions or store real patient information.</div></div></div></>}

        <footer className="footer"><span>♥ LifeLink AI</span><span>Built for Milestone 2 · Full Stack Frontend & AI Development</span></footer>
      </div>
    </section>
  </main>;
}