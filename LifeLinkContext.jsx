 "use client";
import { createContext, useContext, useEffect, useState } from "react";

const LifeLinkContext = createContext(null);

const starterDonors = [
  { id: "d1", name: "Ananya Rao", bloodGroup: "O+", city: "Mangalore", phone: "9000000001", available: true, age: 24 },
  { id: "d2", name: "Rahul Shetty", bloodGroup: "A+", city: "Mangalore", phone: "9000000002", available: true, age: 27 },
  { id: "d3", name: "Meera Nair", bloodGroup: "B+", city: "Udupi", phone: "9000000003", available: true, age: 22 },
  { id: "d4", name: "Arjun Kumar", bloodGroup: "O-", city: "Mangalore", phone: "9000000004", available: false, age: 29 },
  { id: "d5", name: "Diya Fernandes", bloodGroup: "AB+", city: "Surathkal", phone: "9000000005", available: true, age: 25 },
  { id: "d6", name: "Kiran Poojary", bloodGroup: "A-", city: "Udupi", phone: "9000000006", available: true, age: 31 }
];

const starterRequests = [
  { id: "r1", patient: "Demo Patient", bloodGroup: "O+", units: 2, hospital: "City Care Hospital", city: "Mangalore", urgency: "High", status: "Open", createdAt: new Date().toISOString() }
];

export function LifeLinkProvider({ children }) {
  const [donors, setDonors] = useState(starterDonors);
  const [requests, setRequests] = useState(starterRequests);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedDonors = localStorage.getItem("lifelink-donors");
      const savedRequests = localStorage.getItem("lifelink-requests");
      if (savedDonors) setDonors(JSON.parse(savedDonors));
      if (savedRequests) setRequests(JSON.parse(savedRequests));
    } catch (error) {
      console.error("Could not load saved demo data", error);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      localStorage.setItem("lifelink-donors", JSON.stringify(donors));
      localStorage.setItem("lifelink-requests", JSON.stringify(requests));
    }
  }, [donors, requests, ready]);

  const addDonor = (donor) => setDonors((old) => [{ ...donor, id: crypto.randomUUID() }, ...old]);
  const updateDonor = (id, changes) => setDonors((old) => old.map((d) => d.id === id ? { ...d, ...changes } : d));
  const deleteDonor = (id) => setDonors((old) => old.filter((d) => d.id !== id));
  const addRequest = (request) => setRequests((old) => [{ ...request, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...old]);
  const updateRequest = (id, changes) => setRequests((old) => old.map((r) => r.id === id ? { ...r, ...changes } : r));
  const deleteRequest = (id) => setRequests((old) => old.filter((r) => r.id !== id));

  return (
    <LifeLinkContext.Provider value={{ donors, requests, addDonor, updateDonor, deleteDonor, addRequest, updateRequest, deleteRequest }}>
      {children}
    </LifeLinkContext.Provider>
  );
}

export function useLifeLink() {
  const value = useContext(LifeLinkContext);
  if (!value) throw new Error("useLifeLink must be used inside LifeLinkProvider");
  return value;
}