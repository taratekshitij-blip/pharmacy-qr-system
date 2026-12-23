const list = document.getElementById("qr-list");

if (typeof QRCode === "undefined") {
  list.innerHTML = '<p class="empty">QR library could not load. Check your internet connection and refresh.</p>';
} else if (!pharmacies.length) {
  list.innerHTML = '<p class="empty">Add pharmacy records in data.js first.</p>';
} else {
  pharmacies.forEach(pharmacy => {
    const profileUrl = new URL("index.html", window.location.href);
    profileUrl.searchParams.set("id", pharmacy.id);

    const card = document.createElement("article");
    card.className = "qr-card";
    const info = document.createElement("div");
    info.innerHTML = `<h2>${escapeHtml(pharmacy.name)}</h2><p>${escapeHtml(pharmacy.id)}</p><p>${profileUrl.href}</p>`;
    const output = document.createElement("div");
    output.className = "qr-output";
    const qr = document.createElement("div");
    output.appendChild(qr);
    const button = document.createElement("button");
    button.className = "copy-btn";
    button.type = "button";
    button.textContent = "Copy profile link";
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(profileUrl.href);
        button.textContent = "Copied!";
        setTimeout(() => button.textContent = "Copy profile link", 1600);
      } catch {
        button.textContent = "Copy unavailable";
      }
    });
    output.appendChild(button);
    card.append(info, output);
    list.appendChild(card);
    new QRCode(qr, { text: profileUrl.href, width: 150, height: 150, correctLevel: QRCode.CorrectLevel.M });
  });
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[ch]);
}
