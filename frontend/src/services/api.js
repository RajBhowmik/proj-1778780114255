const API_BASE = "/api";

function getHeaders() {
  const headers = { "Content-Type": "application/json" };
  const token = localStorage.getItem("shieldbox_token");
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

async function request(method, path, body = null) {
  const options = { method, headers: getHeaders() };
  if (body) {
    options.body = JSON.stringify(body);
  }
  const res = await fetch(`${API_BASE}${path}`, options);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

// Auth
export function register(email, password, name, company) {
  return request("POST", "/auth/register", { email, password, name, company });
}

export function login(email, password) {
  return request("POST", "/auth/login", { email, password });
}

export function getMe() {
  return request("GET", "/auth/me");
}

// Threats
export function getThreats() {
  return request("GET", "/threats");
}

export function getThreat(id) {
  return request("GET", `/threats/${id}`);
}

export function createThreat(data) {
  return request("POST", "/threats", data);
}

export function updateThreat(id, data) {
  return request("PUT", `/threats/${id}`, data);
}

export function deleteThreat(id) {
  return request("DELETE", `/threats/${id}`);
}

// Vault
export function getVaultItems() {
  return request("GET", "/vault");
}

export function getVaultItem(id) {
  return request("GET", `/vault/${id}`);
}

export function createVaultItem(data) {
  return request("POST", "/vault", data);
}

export function updateVaultItem(id, data) {
  return request("PUT", `/vault/${id}`, data);
}

export function deleteVaultItem(id) {
  return request("DELETE", `/vault/${id}`);
}

// Breaches
export function getBreaches() {
  return request("GET", "/breaches");
}

export function getBreach(id) {
  return request("GET", `/breaches/${id}`);
}

export function createBreach(data) {
  return request("POST", "/breaches", data);
}

export function updateBreach(id, data) {
  return request("PUT", `/breaches/${id}`, data);
}

export function deleteBreach(id) {
  return request("DELETE", `/breaches/${id}`);
}

// Access Policies
export function getAccessPolicies() {
  return request("GET", "/access-policies");
}

export function getAccessPolicy(id) {
  return request("GET", `/access-policies/${id}`);
}

export function createAccessPolicy(data) {
  return request("POST", "/access-policies", data);
}

export function updateAccessPolicy(id, data) {
  return request("PUT", `/access-policies/${id}`, data);
}

export function deleteAccessPolicy(id) {
  return request("DELETE", `/access-policies/${id}`);
}

// Compliance
export function getComplianceChecks() {
  return request("GET", "/compliance");
}

export function getComplianceCheck(id) {
  return request("GET", `/compliance/${id}`);
}

export function createComplianceCheck(data) {
  return request("POST", "/compliance", data);
}

export function updateComplianceCheck(id, data) {
  return request("PUT", `/compliance/${id}`, data);
}

export function deleteComplianceCheck(id) {
  return request("DELETE", `/compliance/${id}`);
}

// AI
export function analyzeThreat(data) {
  return request("POST", "/ai/analyze-threat", data);
}

export function getSecurityInsights(data) {
  return request("POST", "/ai/security-insights", data);
}