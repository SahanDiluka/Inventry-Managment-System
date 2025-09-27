const { app, BrowserWindow } = require("electron");
const path = require("path");
const { spawn } = require("child_process");

let backendProcess;

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  win.loadURL("http://localhost:5173/");
}

app.whenReady().then(() => {
  // Pass USER_DATA_PATH to backend
  backendProcess = spawn('node', [path.join(__dirname, 'Backend/server.js')], {
    stdio: 'inherit',
    env: {
      ...process.env,                     // keep existing environment
      USER_DATA_PATH: app.getPath("userData"), // pass userData path
    }
  });

  createWindow();
});

app.on('window-all-closed', () => {
  if (backendProcess) backendProcess.kill();
  if (process.platform !== 'darwin') app.quit();
});
