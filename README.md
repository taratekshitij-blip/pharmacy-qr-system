# Pharmacy QR Information System

A simple static website for multiple pharmacy profiles and QR-code generation.

## Files
- `index.html`: public pharmacy profile page
- `admin.html`: QR generator page
- `data.js`: pharmacy records
- `app.js`: renders the selected pharmacy
- `admin.js`: creates QR codes
- `style.css`: responsive styling
- `documents/`: approved public documents

## Add a pharmacy
Edit `data.js` and add another object to the `pharmacies` array. Each pharmacy needs a unique `id`, for example `pune-medical-002`.

Example:
```js
{
  id: "pune-medical-002",
  name: "Example Medical",
  owner: "Example Owner",
  licenceNumber: "EXAMPLE-123",
  licenceType: "Retail Drug Licence",
  address: "Pune, Maharashtra, India",
  phone: "Not published",
  expiryDate: "31 December 2027",
  documents: [
    { title: "Drug licence", type: "PDF", path: "documents/example-licence.pdf" },
    { title: "Shop photo", type: "Image", path: "documents/example-shop.jpg" }
  ]
}
```

Copy the document into `documents/` and make `path` match its filename.
Use image paths such as `documents/shop-front.jpg` for images.

## Test locally
Open `index.html` in a browser with a query string, for example:
`index.html?id=demo-pharmacy-001`

For QR generation, open `admin.html` while connected to the internet.

## Publish with GitHub Pages
1. Push the project files to a GitHub repository.
2. Open repository Settings → Pages.
3. Choose Deploy from a branch, branch `main`, folder `/ (root)`.
4. Save and wait for the published URL.
5. Open `admin.html` on the published site to generate QR codes.

## Privacy and security
This is a static public website. It has no login, private storage, database, or access control.
Anyone can view and copy files in a public repository. Only publish documents and details
that the pharmacy owner has explicitly authorized for public access. Do not upload Aadhaar,
personal signatures, private phone numbers, or unrelated personal records.
A displayed licence is not independently verified by this website.
