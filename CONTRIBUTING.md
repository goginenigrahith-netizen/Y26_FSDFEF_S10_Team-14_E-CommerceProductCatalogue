# Working together on Ember & Leaf

Three people, one repository. Every file has exactly one owner, so two people never edit the same file and merge conflicts do not happen.

## Who owns what

| Owner | Pages (project root) | CSS (`css/`) | JavaScript |
|---|---|---|---|
| **Grahith** | `index.html`, `shop.html` | `01-base`, `02-home`, `06-overrides`, `08-extras` | `js/core/*` (data, app, scrub, scrubaudio), `js/pages/home.js`, `js/pages/shop.js` |
| **Likhit** | `coffee.html`, `tea.html`, `product.html`, `about.html` | `03-product`, `05-films` | `js/pages/category.js`, `product.js`, `about.js` |
| **Shankar** | `wishlist.html`, `cart.html`, `checkout.html`, `login.html` | `04-bag`, `07-account-checkout` | `js/pages/wishlist.js`, `cart.js`, `checkout.js`, `login.js` |

`video/`, `images/` and `audio/` hold media only. Add new files with new names; never overwrite someone else's file.

## Rules

1. **Only edit your own files.** Need a change in someone else's file? Message the owner, or open a pull request they review.
2. **Shared pieces belong to Grahith**: the nav bar and footer (repeated in every HTML page), `js/core/` and the base CSS. One person changes them, in one commit, and tells the others to pull.
3. **Never reorder the CSS files.** Every page loads `css/01` to `css/08` in number order, and later files override earlier ones. A new rule goes in your own file only.
4. **Work on your own branch** (`grahith`, `likhit`, `shankar`) and merge to `main` with a pull request.
5. **Pull before you push**: `git pull --rebase origin main`.
6. **One commit = one finished task**, with a clear message, one or two per week.
7. Commit when the work is really done, with your own name and email. Do not backdate commits.

## Daily routine

```
git checkout your-branch
git pull --rebase origin main     # get everyone's latest work
# ...edit only your own files...
git add <your files>
git commit -m "Short clear message"
git push origin your-branch         # then open a pull request into main
```

Run the site with VS Code's Live Server (right-click `index.html`, Open with Live Server).
