# CV Khamar (সিভি খামার)

ফ্রি বাংলা ও English CV এবং জীবন বৃত্তান্ত মেকার। সাইন-আপ লাগে না, তথ্য থাকে আপনার নিজের ব্রাউজারে।

**Live:** https://pritomdas01.github.io/cv-khamar

## ফিচার

- বাংলা জীবন বৃত্তান্ত এবং English CV, একাধিক ডিজাইন সহ
- ধাপে ধাপে প্রশ্নের উত্তর দিয়ে CV তৈরি
- PDF ও JPG ডাউনলোড
- ছবি crop করা ও স্বাক্ষর আপলোড
- Role অনুযায়ী summary, ATS স্কোর ও keyword সাজেশন
- Cover letter তৈরি
- একাধিক CV সেভ, backup ও restore
- অ্যাপের মতো install করা যায়, offline-এও চলে

## প্রাইভেসি

আপনার লেখা তথ্য, ছবি বা স্বাক্ষর কোনো সার্ভারে পাঠানো হয় না। সব কাজ আপনার ডিভাইসেই হয়। Backup ফাইলে আপনার সব তথ্য থাকে, তাই অন্য কাউকে দেবেন না।

## Tech

HTML, CSS, JavaScript (কোনো framework বা build step নেই), [html2canvas](https://html2canvas.hertzen.com/), [jsPDF](https://github.com/parallax/jsPDF)

## ফাইল

| ফাইল | কাজ |
|---|---|
| `index.html` | পুরো অ্যাপ |
| `sw.js` | offline support |
| `manifest.webmanifest` | app install |
| `icon-192.png`, `icon-512.png` | app icon |

## নিজের কম্পিউটারে চালানো

```bash
git clone https://github.com/pritomdas01/cv-khamar.git
cd cv-khamar
python -m http.server 8000
```

তারপর ব্রাউজারে `http://localhost:8000` খুলুন।

## Developer

**Pritom Das (প্রিতম দাশ)**
Self-taught web developer, চট্টগ্রাম, বাংলাদেশ। বাংলাদেশের শিক্ষার্থী ও সাধারণ মানুষের কাজে লাগে এমন tool বানাই।

- Portfolio: https://portfolio-tawny-six-16.vercel.app/
- GitHub: [@pritomdas01](https://github.com/pritomdas01)
