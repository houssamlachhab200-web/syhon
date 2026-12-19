// Service worker minimal : il sert uniquement a afficher les notifications
// « Piece NOK » sur Android. Chrome exige un service worker pour cela.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then((liste) => {
    for (const c of liste) if ("focus" in c) return c.focus();
  }));
});
