# Publishing API (for agents)

Base: `https://matiashernandez.dev`. Every call sends `Authorization: Bearer $PUBLISH_TOKEN`.

| Call | What it does |
|---|---|
| `POST /admin/api/articles` | Upsert by `slug`. A new post needs `title` and `content`; it starts as a draft. |
| `PATCH /admin/api/articles` | Updates only the fields sent (`slug` names the post). |
| `POST /admin/api/upload` | Uploads an image (multipart `file`) and returns its URL. |
| `GET /admin/api/covers?q=…&perPage=12` | Searches Unsplash for landscape cover photos. |
| `POST /admin/api/covers` `{slug, photoId}` | Sets the post's cover and photo credit. |
| `POST /admin/api/newsletter/weekly` | Builds the week's Kit draft (`?dryRun=1` only reports). |

Article fields: `title`, `description`, `content` (Markdown), `tags` (string array), `theme`, `series`, `seriesPart`, `status` (`draft` or `published`), `publishedAt` (ISO), `lang`, `youtubeUrl`, `shortUrl`, `banner`, `bannerCredit`, `bannerCreditUrl`.

## Cover photo: every post gets one

A post without a cover reads as a wall of text on the post page, /blog and the home page. After the article exists:

1. Write 4 or 5 searches for **concrete, photographable objects** that carry the post's idea as a metaphor, not its literal topic. Stock photos of "AI" or "code" are clichés: avoid robots, glowing brains, circuit boards, code on screens and people at laptops.
   Example: "Un LLM no piensa: predice" (next-token prediction) → `scrabble letters`, `dice`, `typewriter`, `crystal ball`. It got white letter tiles tumbling on black: tokens picked one at a time.
2. Run each search (`perPage=6`), download the `preview` images, and **look at them** (a contact sheet is fastest). Never pick by description alone.
3. Pick the best photo:
   - It carries the idea at a glance.
   - It is dark or low-key: the site is mostly dark (zinc-950 with cyan accents), so a bright white photo looks like a hole in the page.
   - One clear subject, which still reads when cropped to 2:1 (post page) and 16:9 (cards).
   - It has no text or logos that compete with the title, and no faces of real people.
   - It isn't the cover of another recent post.
4. `POST /admin/api/covers {slug, photoId}`. This sets `banner` and the credit ("Foto: <author> en Unsplash"), and registers the download as Unsplash's API terms require. Don't set `banner` by hand for Unsplash photos: that skips the credit and the download registration.
5. Tell Matías which photo you picked and why, in one line, with the photo's page link (`bannerCreditUrl`), so he can ask for another.

Pages are cached for 60 seconds, so the cover appears within about a minute.
