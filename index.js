const readline = require("readline-sync");
const { fetchWorkspaces } = require("./utils/get-workspace");
const { fetchProjects } = require("./utils/get-projects");
const { uploadEntries } = require("./utils/upload-entries");
const { askCsvPath } = require("./utils/ask-csv-path");

async function main() {
  try {
    const workspaces = await fetchWorkspaces();
    if (!Array.isArray(workspaces) || workspaces.length === 0) {
      console.log("No workspaces found.");
      return;
    }

    console.log("\n📂 Available Workspaces:\n");
    workspaces.forEach((ws, i) => {
      console.log(`[${i}] ${ws.name} (ID: ${ws.id})`);
    });

    const workspaceIndex = readline.questionInt(
      "\nSelect a workspace by number: "
    );
    const selectedWorkspace = workspaces[workspaceIndex];
    if (!selectedWorkspace) {
      console.error("❌ Invalid workspace selection");
      return;
    }

    const workspaceId = selectedWorkspace.id;
    console.log(
      `\n✅ Selected Workspace: ${selectedWorkspace.name} (ID: ${workspaceId})`
    );

    const projects = await fetchProjects(workspaceId);
    if (!Array.isArray(projects) || projects.length === 0) {
      console.log("\n📭 No projects found in this workspace.");
      return;
    }

    console.log("\n📁 Available Projects:\n");
    projects.forEach((proj, i) => {
      console.log(`[${i}] ${proj.name} (ID: ${proj.id})`);
    });

    const projectIndex = readline.questionInt("\nSelect a project by number: ");
    const selectedProject = projects[projectIndex];
    if (!selectedProject) {
      console.error("❌ Invalid project selection");
      return;
    }

    console.log(
      `\n✅ Selected Project: ${selectedProject.name} (ID: ${selectedProject.id})`
    );

    console.log(
      `\n📌 Summary:\nWorkspace ID: ${workspaceId}\nProject ID: ${selectedProject.id}\n`
    );

    const csvPath = askCsvPath();

    await uploadEntries(workspaceId, selectedProject.id, csvPath);
  } catch (err) {
    console.error("❌ Error:", err.response?.data || err.message);
  }
}

main();
