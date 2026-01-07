SPF Checker SPA
A clean, responsive Single Page Application (SPA) built with React and Tailwind CSS that allows users to perform DNS lookups to verify Sender Policy Framework (SPF) records.

Features
Real-time DNS Lookup: Uses Google’s DNS-over-HTTPS (DoH) API to fetch TXT records directly from the browser.

SPF Filtering: Automatically identifies and parses records starting with v=spf1.

Syntax Highlighting: Visually identifies include: and redirect= mechanisms for easier debugging.

Responsive Design: Fully optimized for mobile and desktop viewing.

Error Handling: Gracefully handles invalid domains, network timeouts, and domains missing SPF records.

Tech Stack
Frontend: React.js

Styling: Tailwind CSS

API: Google DNS-over-HTTPS

Installation & Setup
Clone the repository:

Bash
git clone https://github.com/your-username/spf-checker.git
cd spf-checker
Install dependencies:

Bash
npm install
Run the application:

Bash
npm start
The app will be available at http://localhost:3000.

Assumptions & Limitations
Recursive Lookups: This tool currently displays the primary SPF record. It highlights include: tags but does not automatically resolve the nested records (planned for future updates).

CORS: The app relies on the Google DNS API which supports Cross-Origin Resource Sharing (CORS), eliminating the need for a dedicated backend proxy.

Browser Security: DNS lookups are performed over HTTPS for security and privacy.