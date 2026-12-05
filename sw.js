// Seurantasivun service worker: vain asennettavuutta varten. Ei välimuistia, joten sivu
// ja tiedot haetaan aina verkosta (ei vanhentunutta näkymää).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
