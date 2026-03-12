import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API Route to serve deployment scripts
  app.get("/api/install/:os", (req, res) => {
    const os = req.params.os.toLowerCase();
    let fileName = "";
    let contentType = "text/plain";

    if (os === "linux") {
      fileName = "linux.sh";
    } else if (os === "macos") {
      fileName = "macos.sh";
    } else if (os === "windows") {
      fileName = "windows.ps1";
    } else {
      return res.status(404).send("OS not supported. Use linux, macos, or windows.");
    }

    const filePath = path.join(process.cwd(), "scripts", fileName);
    
    if (fs.existsSync(filePath)) {
      res.setHeader("Content-Type", contentType);
      res.sendFile(filePath);
    } else {
      res.status(404).send("Script file not found.");
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "OllamaDeployer" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`OllamaDeployer Web Service running on http://localhost:${PORT}`);
  });
}

startServer();
