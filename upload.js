require("dotenv").config();
const fs = require("fs");
const path = require("path");

function must(name) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing ${name} in .env`);
  return v;
}

function readModules() {
  const dir = path.join(__dirname, "src");
  const modules = {};

  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".js")) continue;
    const name = file.slice(0, -3);
    modules[name] = fs.readFileSync(path.join(dir, file), "utf8");
  }

  if (!modules.main) throw new Error("src/main.js is required");
  return modules;
}

(async () => {
  const token = must("SCREEPS_TOKEN");
  const branch = process.env.SCREEPS_BRANCH || "default";
  const modules = readModules();

  // Node 18+ has global fetch. If you're on Node 16, upgrade.
  const res = await fetch("https://screeps.com/api/user/code", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Token": token
    },
    body: JSON.stringify({ branch, modules })
  });

  const text = await res.text();
  if (!res.ok) throw new Error(`Upload failed (${res.status}): ${text}`);

  console.log(`Uploaded to official branch="${branch}" modules=[${Object.keys(modules).sort().join(", ")}]`);
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
