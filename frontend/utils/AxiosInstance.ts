import axios from "axios";

// Use NEXT_PUBLIC_API_URI so it's available in the browser when using Next.js.
// Fallback to the local backend + the /api prefix used by the server.
const baseURL = process.env.NEXT_PUBLIC_API_URI || "http://localhost:5000/api";

const axiosInstance = axios.create({
  baseURL,
});

export default axiosInstance;
