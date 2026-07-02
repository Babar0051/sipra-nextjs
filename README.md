# SIPRA & COMPANY — Next.js Website

Ye aapki website ka Next.js (App Router) version hai, bilkul same design, same layout, same animations ke sath. Sirf framework HTML se Next.js (React) main convert kiya gaya hai.

## Setup

1. Project folder open karain terminal main:
   ```
   cd sipra-nextjs
   npm install
   ```

2. Development server chalayen:
   ```
   npm run dev
   ```
   Phir browser main `http://localhost:3000` open karain.

3. Production build:
   ```
   npm run build
   npm start
   ```

## Images (IMPORTANT)

Apni images is folder main dalain — same naam aur same `images` folder structure jo pehle tha:

```
public/images/sipra.png   <-- logo (jo rotate hota hai)
public/images/sb.jpeg     <-- founder ki photo
```

Next.js main `public` folder root-level static files ke liye hota hai, isliye `/images/...` path automatically `public/images/...` se serve hoga — exactly waisay he jaisay pehle `./images/...` HTML main kaam karta tha.

## Kya kya same rakha gaya hai

- Pura design, colors, fonts, spacing — bilkul same CSS (`app/globals.css`)
- Logo rotate/spin animation (`spinPause` keyframe) — same
- Header, Hero, Founder's Message, Services, Clients, Contact, Footer — sab sections same
- Mobile menu toggle, scroll par active nav link, aur fade-in-on-scroll — sab JavaScript logic React `useEffect` main convert karke same behavior diya gaya hai
- Font Awesome icons — same CDN se load ho rahe hain
- Google Maps embed — same

## Folder Structure

```
sipra-nextjs/
├── app/
│   ├── layout.js      -> Root layout (Font Awesome CDN + metadata)
│   ├── page.js         -> Pura page content (Header se Footer tak)
│   └── globals.css     -> Saari original CSS
├── public/
│   └── images/          -> YAHAN apni sipra.png aur sb.jpeg dalain
├── package.json
└── next.config.js
```
