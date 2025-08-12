import axios from "axios";
import { headers } from "../headers.js";

export async function fetchWorkspaces() {
  const url = "https://api.clockify.me/api/v1/workspaces";
  const response = await axios.get(url, { headers });
  return response.data;
}
