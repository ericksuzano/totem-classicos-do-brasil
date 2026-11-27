/**
 * Processo principal do Electron.
 *
 * - Abre o jogo em tela cheia (modo quiosque) para o totem.
 * - Carrega apenas arquivos locais (funciona sem internet).
 * - Renderer isolado: sem Node, com contextIsolation e sandbox.
 *
 * Alvo principal: TV de 43" em pé (vertical). Em produção a janela abre em
 * tela cheia na tela vertical conectada (se houver); senão, na tela principal.
 *
 * Desenvolvimento (janela comum, redimensionável, DevTools liberado):
 *   npm run dev          -> simula a TV em pé (9:16) cabendo no monitor
 *   npm run dev:desktop  -> janela horizontal 16:9 (layout desktop)
 */
const { app, BrowserWindow, Menu, screen, shell } = require('electron');
const path = require('node:path');

const isDev = process.argv.includes('--dev');
const devLandscape = process.argv.includes('--landscape');

/** Tela do totem: a primeira tela em pé (altura > largura) ou a principal. */
function pickKioskDisplay() {
  const portrait = screen.getAllDisplays().find((d) => d.bounds.height > d.bounds.width);
  return portrait || screen.getPrimaryDisplay();
}

/** Janela de desenvolvimento proporcional (9:16 ou 16:9) que cabe no monitor. */
function devWindowBounds() {
  const area = screen.getPrimaryDisplay().workArea;
  const ratio = devLandscape ? 16 / 9 : 9 / 16;
  let height = Math.round(area.height * 0.92);
  let width = Math.round(height * ratio);
  if (width > area.width * 0.92) {
    width = Math.round(area.width * 0.92);
    height = Math.round(width / ratio);
  }
  return {
    width,
    height,
    x: area.x + Math.round((area.width - width) / 2),
    y: area.y + Math.round((area.height - height) / 2)
  };
}

// Uma única instância do jogo no totem
if (!app.requestSingleInstanceLock()) {
  app.quit();
}

function createWindow() {
  const bounds = isDev ? devWindowBounds() : pickKioskDisplay().bounds;

  const win = new BrowserWindow({
    ...bounds,
    show: false,
    fullscreen: !isDev,
    kiosk: !isDev,
    autoHideMenuBar: true,
    backgroundColor: '#040b2a',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
      devTools: isDev
    }
  });

  Menu.setApplicationMenu(null);

  win.loadFile(path.join(__dirname, '..', 'index.html'));

  win.once('ready-to-show', () => win.show());

  const contents = win.webContents;

  // Sem zoom por gesto de pinça ou Ctrl+roda
  contents.setVisualZoomLevelLimits(1, 1);
  contents.on('zoom-changed', () => contents.setZoomFactor(1));

  // O jogo nunca navega para fora dos arquivos locais nem abre janelas
  contents.on('will-navigate', (event) => event.preventDefault());
  contents.setWindowOpenHandler(({ url }) => {
    if (isDev && /^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  // Em produção bloqueia atalhos de recarregar/DevTools/zoom
  if (!isDev) {
    contents.on('before-input-event', (event, input) => {
      const key = (input.key || '').toLowerCase();
      const ctrl = input.control || input.meta;
      if (
        key === 'f5' || key === 'f11' || key === 'f12' ||
        (ctrl && ['r', '+', '-', '=', '0', 'w'].includes(key)) ||
        (ctrl && input.shift && key === 'i')
      ) {
        event.preventDefault();
      }
    });
  }

  if (isDev) contents.openDevTools({ mode: 'detach' });
}

app.on('second-instance', () => {
  const [win] = BrowserWindow.getAllWindows();
  if (win) {
    if (win.isMinimized()) win.restore();
    win.focus();
  }
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => app.quit());
