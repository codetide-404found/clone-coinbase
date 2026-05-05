const BASE_URL = import.meta.env.VITE_API_URL || "https://coinbase-backend-e9mh.onrender.com";

const request = async (endpoint, options = {}) => {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || data.message || "Something went wrong");
  return data;
};

// Auth
export const registerUser = (body) =>
  request("/api/auth/register", { method: "POST", body: JSON.stringify(body) });

export const loginUser = (body) =>
  request("/api/auth/login", { method: "POST", body: JSON.stringify(body) });

export const logoutUser = () =>
  request("/api/auth/logout", { method: "POST" });

// Profile
export const getProfile = () => request("/api/auth/profile");

// Crypto
export const getAllCryptos = () => request("/api/crypto");
export const getTopGainers = () => request("/api/crypto/gainers");
export const getNewListings = () => request("/api/crypto/new");
export const addCrypto = (body) =>
  request("/api/crypto", { method: "POST", body: JSON.stringify(body) });
