# Jordan Forman: personal website

A simple, self-contained website made of plain HTML and one CSS file. It needs no template "assets" folder, no build step and no extra software. Upload the files to GitHub and it works.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | Home page: banner, About summary, featured articles |
| `about.html` | About Me, Art, Outreach |
| `research.html` | Research areas and publications |
| `cv.html` | CV download, education, honors and all featured articles |
| `resources.html` | Useful links |
| `404.html` | Shown when someone visits a page that doesn't exist |
| `style.css` | **All colors, fonts and layout** for every page |
| `script.js` | Opens and closes the menu on phones |
| `images/` | Your photos (currently placeholder images) |
| `files/` | Put your CV PDF here |

Anything still to fill in is marked **`[PLACEHOLDER: ...]`** and shows on the site with a dashed gold line on its left, so it's easy to spot.

---

## 1. Put the site on GitHub Pages

Official guide: <https://docs.github.com/en/pages/quickstart>

1. Sign in to GitHub and click **+** (top right) > **New repository**.
2. Name the repository exactly **`yourusername.github.io`**, using your own GitHub username, all lowercase. Your site will live at `https://yourusername.github.io`.
   - If you already have that repository (your old Solid State site), open it instead. You can delete the old files first, or just upload these on top. Uploading replaces files with the same name; the old `assets/`, `generic.html` and `elements.html` can be deleted afterwards since nothing uses them.
3. Set it to **Public** (free GitHub accounts need a public repository for Pages) and click **Create repository**.
4. On the repository page, click **Add file > Upload files**.
5. Unzip the website zip on your computer, open the unzipped folder, select **everything inside it** (the `.html` files, `style.css`, `script.js`, `README.md`, and the `images` and `files` folders) and drag it into the browser window. `index.html` must end up at the top level of the repository, not inside another folder.
6. Click **Commit changes**.
7. Go to **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose branch **main** and folder **/ (root)**, and click **Save**.
8. Wait a minute or two and visit `https://yourusername.github.io`. The Settings > Pages screen also shows the link once it's live.

**Editing later:** open any file on GitHub, click the pencil icon, make your change and click **Commit changes**. The site updates a minute or so later. If you don't see a change, do a hard refresh (Ctrl+Shift+R on Windows, Cmd+Shift+R on Mac).

---

## 2. Change the colors

Open `style.css`. The very first block, marked **`1. COLORS <-- CHANGE YOUR COLORS HERE`**, holds every color on the site:

```css
--color-background:     #0b0f1e;  /* page background */
--color-accent:         #f4d03f;  /* gold: your name, headings, buttons */
...
```

Change a hex code there and it changes everywhere. Pick hex codes with any color picker (search "color picker" in your browser). Keep the text colors light if the backgrounds are dark, so the text stays readable. To check readability, paste your text and background colors into WebAIM's contrast checker: <https://webaim.org/resources/contrastchecker/>.

The top banner gradient is the `--hero-gradient` line in the same block.

## 3. Swap the images

The `images` folder has placeholder pictures. The easiest way to replace one is to **upload your photo with exactly the same file name**, so you don't need to touch any HTML:

| File name | Where it shows |
|---|---|
| `images/profile.jpg` | Round portrait on Home and About Me (a square photo works best) |
| `images/article-nasa.jpg` | NASA Goddard card |
| `images/article-florida-today.jpg` | Florida Today card |
| `images/article-teamup.jpg` | TEAM-Up Together card |
| `images/article-florida-tech.jpg` | Florida Tech card |

Your old site used `images/IMG_9995.jpg` and `images/DSC_0420.jpeg`. Rename those to `profile.jpg` and `article-nasa.jpg` before uploading. File names are case-sensitive on GitHub: `Profile.JPG` is not the same as `profile.jpg`.

If you'd rather keep a different file name, edit the matching `src="images/..."` in the HTML. For the portrait, also update the `alt="..."` text, which describes the picture for screen readers.

## 4. Add your CV

Save your CV as a PDF named **`Jordan_Forman_CV.pdf`** and upload it into the `files` folder (on GitHub, open the `files` folder first, then **Add file > Upload files**). The Download button on `cv.html` will then work.

## 5. Change your email address

Search every `.html` file for `your.email@ucsc.edu` and replace it (it appears twice per page, in the footer). Using your browser's find (Ctrl+F / Cmd+F) inside GitHub's editor is the quickest way.

## 6. Edit text

Each page is ordinary HTML. Text sits between tags like `<p>...</p>` (paragraph) or `<h2>...</h2>` (heading). Change the words between the tags and leave the tags alone. When you replace a placeholder, also remove `class="placeholder"` from that line so the dashed line goes away.

## 7. Add a new page

1. Copy `resources.html` and rename the copy, for example `art.html` (lowercase, no spaces).
2. In the new file, change the `<title>` and the text inside `<section class="page-banner">` and `<main>`.
3. Add the page to the menu. In **every** `.html` file, find the list that starts with `<nav id="site-menu"` and add a line:
   ```html
   <li><a href="art.html">Art</a></li>
   ```
4. In `art.html` only, add `aria-current="page"` to that link so it's highlighted when you're on it, and remove `aria-current="page"` from the Resources link that was copied over.

## 8. Add another featured article

In `cv.html` (and `index.html` if you want it on the home page), copy one whole `<article class="card"> ... </article>` block, paste it right after the others, and change the link, image, title and description.

---

Fonts: the site uses the free Montserrat font from Google Fonts. To change it, edit `--font-body` in `style.css` and the `fonts.googleapis.com` link near the top of each page.
