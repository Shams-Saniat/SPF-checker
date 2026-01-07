# SPF Checker SPA

A clean, responsive **Single Page Application (SPA)** built with **React** and **Tailwind CSS** that allows users to perform DNS lookups to verify **Sender Policy Framework (SPF)** records.

---

## Features

- **Real-time DNS Lookup**  
  Uses Google’s **DNS-over-HTTPS (DoH) API** to fetch TXT records directly from the browser.

- **SPF Filtering**  
  Automatically identifies and parses records starting with `v=spf1`.

- **Syntax Highlighting**  
  Visually identifies `include:` and `redirect=` mechanisms for easier debugging.

- **Responsive Design**  
  Fully optimized for both mobile and desktop viewing.

- **Error Handling**  
  Gracefully handles invalid domains, network timeouts, and domains missing SPF records.

---

## Tech Stack

- **Frontend:** React.js  
- **Styling:** Tailwind CSS  
- **API:** Google DNS-over-HTTPS (DoH)

---

