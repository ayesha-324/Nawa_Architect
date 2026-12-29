# NAWA Architect

React, Vite and custom CSS. Open this folder in VS Code using Node 22.12 or later.

1. Run `npm ci`.
2. Run `npm run dev` and open the URL shown in the terminal.
3. Run `npm run build` to regenerate dist. Use `npm run preview` for the production build.

For Vercel, use the Vite preset and dist output. For static hosting, upload the contents of dist to the web root. Use a web server to preview the files.

## NAWA13 editing guide

VS Code mein woh folder open karein jahan package.json hai. Source files edit karein. Har build par dist dobara banta hai.

| Kya change karna hai | File |
| --- | --- |
| Section order aur shared state | src/App.jsx |
| Logo, menu, hero | src/components/Brand.jsx, Navbar.jsx, Hero.jsx |
| Projects aur hero slides | src/data/projects.js |
| Gallery, popup aur zoom | src/components/Projects.jsx, ProjectDialog.jsx, Viewer.jsx |
| Services aur process | src/data/services.js, src/data/stages.js |
| Service images | src/components/Services.jsx |
| About aur description | src/components/About.jsx, StudioDescription.jsx |
| Inquiry form, timings, map | src/components/Contact.jsx, BusinessHours.jsx, LocationMap.jsx |
| Google Maps link, WhatsApp aur navigation | src/data/site.js |
| Social links | src/components/Footer.jsx |
| Images | public/ |
| Scroll animation logic | src/hooks/useScrollAnimations.js |
| CSS files ka order | src/styles/index.css |

CSS ke liye src/styles mein section ki file dekhein. Theme aur responsive rules bhi isi folder mein hain. Design same rakhne ke liye index.css mein imports ka order rehne dein.

GitHub par project root ki files rakhein. node_modules upload karne ki zaroorat nahi. Agar NAWA12 ki repository update kar rahi hain to purani root main.jsx aur style.css ki jagah ab src/ hai. Nayi index.html bhi saath update karein.

## Media and features

The eight exterior renders were extracted from supplied screenshots. The drawing and desk images come from the existing NAWA website and illustrate the drawing process. No video files were supplied for this revision.

The project viewer supports zoom up to 400%, drag or touch scrolling, arrow keys, and Escape. Detail depends on the original resolution. The footer links directly to the supplied social profiles. The contact form validates project details in the browser and offers WhatsApp and email drafts for the visitor to send. No server storage or automatic delivery. The studio uses the supplied Maps link and shows regular daily hours in Asia/Karachi.
Map graphic based on © OpenStreetMap contributors (ODbL), https://www.openstreetmap.org/copyright . The local SVG works without third-party map scripts. The entire map, address and directions button link to the studio’s Google Maps listing.
