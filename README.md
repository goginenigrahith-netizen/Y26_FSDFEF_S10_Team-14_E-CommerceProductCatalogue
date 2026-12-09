# Y26_FSDFEF_S10_Team-14_E-CommerceProductCatalogue
E-Commerce Product Catalogue project built by Team 14 (Section 10, FSDFEF, Y26) featuring product browsing, filtering, and catalogue management.
Ember & Leaf

A premium, front-end-only e-commerce catalogue for coffee, tea, brewing gear and tableware. Built with plain HTML, CSS and JavaScript — no frameworks, no build step, no backend. Open index.html and it runs.

Made as a school project.

Features
Cinematic scroll films – the Coffee, Shop all and Tea pages scrub a video with the scrollbar, with chapters that fade in over the film.
Home page – two looping videos that crossfade as you scroll, with a pour sound that follows the crossfade (Web Audio, off by default; use the Sound switch at the bottom-left).
A different background video on every page; Profile and Our Story play theirs once and rest on the last frame.
Product pages – photo gallery with arrows, a short film per product, details and related items.
Wishlist and cart – add, remove and change quantities; everything is saved in the browser (localStorage).
Checkout – address form and a simulated "Buy now". No payment is taken and nothing is sent anywhere.
Profile page – sign in / sign up (stored locally in the browser only), order history and saved address.
Design – Bodoni Moda + Jost, a palette of ink, plum, champagne, copper, rose and ivory, soft reveal-on-scroll animations, and layouts that use wide screens fully.
Pages
Page	File
Home	index.html
Coffee	coffee.html
Tea	tea.html
Shop all	shop.html
Product	product.html
Our story	about.html
Wishlist	wishlist.html
Cart	cart.html
Checkout	checkout.html
Profile / sign in	login.html
Run it

No install needed.

Download or clone the repository.
Double-click index.html, or open it in your browser. It also works from VS Code's Live Server.

Best viewed on a desktop browser (Chrome, Edge or Firefox). Mobile layouts exist but are a lower priority.

Sound: browsers block audio until you interact with the page. Click the Sound button once to turn it on. The audio is embedded in the home page, so it works even when opened straight from a file.

Project structure
ember-leaf/
├── index.html … login.html   the ten pages
├── css/style.css             all styles
├── js/
│   ├── data.js               product catalogue
│   ├── app.js                shared: nav, cart, wishlist, reveals, video handling
│   ├── scrub.js              scroll-scrubbed video and chapters
│   ├── scrubaudio.js         home-page pour sound (Web Audio)
│   └── home, shop, category, product, cart, checkout, wishlist, login, about .js
├── video/                    background and product films (MP4)
├── images/site/              product photos and video posters
└── audio/pour.mp3            pour sound
Tech

HTML5 · CSS3 (sticky layouts, clip-path, custom properties) · vanilla JavaScript · Web Audio API · localStorage.

Credits
Photos: free-licence images from Unsplash.
Pour sound: "Pouring Hot Tea" from SoundBible, public domain.
Fonts: Bodoni Moda and Jost from Google Fonts.
Notes

This is a demo catalogue. Products, prices and brand are fictional, and there is no real checkout, payment or account system.

Licence

For educational use. Third-party photos, sounds and fonts keep their own licences (see Credits).
