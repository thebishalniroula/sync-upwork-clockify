import axios from "axios";
import { parse } from "csv-parse/sync";
import { DateTime } from "luxon";
import { headers } from "../headers.js";
import fs from "fs";

export async function uploadEntries(workspaceId, projectId, csvPath) {
  const BASE_URL = `https://api.clockify.me/api/v1/workspaces/${workspaceId}/time-entries`;
  const csvContent = fs.readFileSync(csvPath, "utf-8");
  const records = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
  });

  console.log(records);

  for (const entry of records) {
    const date = entry.Date;
    const hours = parseFloat(entry.Hours);

    if (isNaN(hours) || hours <= 0) {
      console.warn(`⏭️ Skipping invalid hours for ${date}: "${entry.Hours}"`);
      continue;
    }

    const start = DateTime.fromISO(`${date}T09:00:00Z`);
    const end = start.plus({ hours });

    const payload = {
      billable: true,
      type: "REGULAR",
      description: entry.Memo || "Imported from Upwork",
      projectId,
      start: start.toISO(),
      end: end.toISO(),
      tagIds: [],
    };

    try {
      await axios.post(BASE_URL, payload, { headers });
      console.log(`✅ Uploaded ${date}: ${hours} hrs`);
    } catch (error) {
      const err = error.response?.data || error.message;
      console.error(`❌ Failed ${date}:`, err);
    }
  }
}
