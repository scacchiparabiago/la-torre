self.addEventListener("push", function (event) {
  var dati = { titolo: "Circolo Scacchi Parabiago", testo: "C'è un evento nuovo.", url: "./" };
  if (event.data) {
    try {
      var letti = event.data.json();
      if (letti && typeof letti === "object") dati = letti;
    } catch (errore) {}
  }
  event.waitUntil(self.registration.showNotification(dati.titolo || "Circolo Scacchi Parabiago", {
    body: dati.testo || "C'è un evento nuovo.",
    icon: "icona.png",
    badge: "icona.png",
    lang: "it",
    data: { url: dati.url || "./" }
  }));
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || "./";
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (finestre) {
    for (var i = 0; i < finestre.length; i++) {
      if (finestre[i].url.indexOf("la-torre") !== -1 && finestre[i].focus) return finestre[i].focus();
    }
    if (clients.openWindow) return clients.openWindow(url);
  }));
});
