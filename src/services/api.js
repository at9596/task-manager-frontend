import axios from "axios";
import { API_URL, TIMEOUT, HEADERS } from "./constants";

export default axios.create({
  baseURL: API_URL,
  timeout: TIMEOUT,
  headers: HEADERS,
});

