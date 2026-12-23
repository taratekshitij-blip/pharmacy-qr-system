const root = document.getElementById("profile");
document.getElementById("year").textContent = new Date().getFullYear();

function safeText(value) {
  return String(value ?? "Not provided").replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[ch]);
}

function renderProfile(pharmacy) {
  const docs = (pharmacy.documents || []).map(doc => `
    <a class="doc" href="${encodeURI(doc.path)}" target="_blank" rel="noopener noreferrer">
      <span>
        <span class="doc-name">${safeText(doc.title)}</span>
        <span class="doc-type">${safeText(doc.type)}</span>
      </span>
      <span class="view-link">View ↗</span>
    </a>`).join("");

  root.innerHTML = `
    <div class="profile-head">
      <div>
        <p class="eyebrow">PHARMACY PROFILE</p>
        <h1>${safeText(pharmacy.name)}</h1>
        <p class="subtitle">Public pharmacy information</p>
      </div>
      <span class="status">Information page</span>
    </div>
    <h2>Pharmacy and licence details</h2>
    <dl class="details">
      <div class="detail"><dt>Owner name</dt><dd>${safeText(pharmacy.owner)}</dd></div>
      <div class="detail"><dt>Drug licence number</dt><dd>${safeText(pharmacy.licenceNumber)}</dd></div>
      <div class="detail"><dt>Licence type</dt><dd>${safeText(pharmacy.licenceType)}</dd></div>
      <div class="detail"><dt>Expiry date (as supplied)</dt><dd>${safeText(pharmacy.expiryDate)}</dd></div>
      <div class="detail"><dt>Address</dt><dd>${safeText(pharmacy.address)}</dd></div>
      <div class="detail"><dt>Public contact</dt><dd>${safeText(pharmacy.phone)}</dd></div>
    </dl>
    <h2>Approved documents</h2>
    <div class="documents">${docs || '<p class="empty">No documents have been added.</p>'}</div>
  `;
}

const pharmacyId = new URLSearchParams(window.location.search).get("id");
const selected = pharmacies.find(p => p.id === pharmacyId);

if (!pharmacyId) {
  root.innerHTML = '<div class="empty"><h2>Pharmacy QR profile</h2><p>Scan a pharmacy-specific QR code to view its information.</p></div>';
} else if (!selected) {
  root.innerHTML = '<div class="empty"><h2>Pharmacy not found</h2><p>Please check the QR code or contact the pharmacy.</p></div>';
} else {
  renderProfile(selected);
}
