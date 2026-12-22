# Scanner waitlist + Cursos "Próximamente"
Type: task
Status: resolved
Blocked by: 06
Source: Site improvement plan https://claude.ai/artifact/BWg2bgMiQCVVfANPEsJrDX (Escáner, Cursos)

- Scanner before launch: what it finds, waitlist signup (tag `scanner-waitlist`), disclaimer. At launch: install command, sample report, GitHub/npm links, "Escanea tu repo conmigo" → booking.
- Cursos: past courses as credentials (done), add "Próximamente" product block with waitlist (tag `product-waitlist`).
- Scanner is a real tool; waitlist until release, March 2027.

## From kentcdodds.com review (2026-12-18)
- Cursos grid: one card per course, one-line promise each, mark the current one "Enfoque actual".

## Answer
Scanner pre-launch (what it finds, waitlist tagged scanner-waitlist, disclaimer) was already live. /cursos now shows "Próximamente: kit, taller y cohorte" waitlist (tag kit-waitlist) above past courses while PRODUCTS_LIVE is false. Launch-day scanner content (install command, sample report, GitHub/npm, "Escanea tu repo conmigo") goes with the scanner release in March: set SCANNER_REPO_URL.
