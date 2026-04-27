import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({
  baseURL: API,
  headers: { "Content-Type": "application/json" },
});

export async function listCamps() {
  const { data } = await api.get("/camps");
  return data;
}

export async function getCamp(id) {
  const { data } = await api.get(`/camps/${id}`);
  return data;
}

export async function createRegistration(payload) {
  const { data } = await api.post("/registrations", payload);
  return data;
}

export async function createContact(payload) {
  const { data } = await api.post("/contact", payload);
  return data;
}

export async function createCheckoutSession(payload) {
  const { data } = await api.post("/payments/checkout/session", payload);
  return data;
}

export async function getPaymentStatus(sessionId) {
  const { data } = await api.get(`/payments/checkout/status/${sessionId}`);
  return data;
}
