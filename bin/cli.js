#!/usr/bin/env node

import yargs from "yargs/yargs";
import { hideBin } from "yargs/helpers";
import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import axios from "axios";
import detect from "detect-port";
import process from "process";

// --- ES Module Path Setup ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// --- Command-Line Setup ---
const argv = yargs(hideBin(process.argv))
  .command("start", "Start the uiframe emulator", (yargs) => {
    return yargs
      .option("p", {
        alias: "port",
        describe: "Port to run the uiframe server on",
        type: "number",
        default: 4000,
      })
      .option("url", {
        describe: "Custom project URL (e.g. http://localhost:5000)",
        type: "string",
      });
  })
  .demandCommand(1, "You must provide a command, e.g. 'uiframe start'")
  .help()
  .alias("h", "help")
  .epilog("For more info, visit: https://www.npmjs.com/package/uiframe").argv;

// --- Express App Setup ---
async function startEmulator() {
  const app = express();
  let emulatorPort = await detect(argv.port);
  let targetUrl = argv.url;

  // If no --url given, auto-detect
  if (!targetUrl) {
    const candidatePorts = [3000, 5173, 8080, 4200];
    for (const port of candidatePorts) {
      try {
        await axios.get(`http://localhost:${port}`, { timeout: 1500 });
        targetUrl = `http://localhost:${port}`;
        break;
      } catch (err) {}
    }
  }

  if (!targetUrl) {
    console.error("\n❌ No running project detected.");
    console.error(
      "👉 Please start your project first (npm run dev / start), or pass --url.\n"
    );
    process.exit(1);
  }

  // Middleware & Views
  app.set("view engine", "ejs");
  app.set("views", path.join(__dirname, "../views"));
  app.use(express.static(path.join(__dirname, "../public")));

  app.get("/", (req, res) => {
    res.render("index", { targetUrl });
  });

  const server = app.listen(emulatorPort, () => {
    console.log(`\n🚀 uiframe emulator running!`);
    console.log(`   Previewing: ${targetUrl}`);
    console.log(`   Emulator UI: http://localhost:${emulatorPort}\n`);
  });

  // Auto-close when target project closes
  const interval = setInterval(async () => {
    try {
      await axios.get(targetUrl, { timeout: 1500 });
    } catch (err) {
      console.log("\n⚠️ Target project stopped. Shutting down emulator...\n");
      clearInterval(interval);
      server.close(() => process.exit(0));
    }
  }, 3000);
}

// --- Run Command ---
if (argv._[0] === "start") {
  startEmulator();
}
