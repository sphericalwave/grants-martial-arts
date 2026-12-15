# Grant's Martial Arts Academy — Site

Static site for [grantsmartialarts.ca](https://www.grantsmartialarts.ca). Dark theme, mobile-responsive, no framework. GitHub Pages builds it with Jekyll on every push to `main`, so there is no build step.

- One HTML file per page (`schedule.html` is served at `/schedule`), each starting with its title, Google description and address.
- `_layouts/default.html` holds the shared page shell; `_includes/` holds the menu, footer and booking lightbox.
- `pricing.html`, `trial.html` and `contact.html` forward addresses from the old Wix site.
- **Moving to grantsmartialarts.ca:** change `url` and `baseurl` in `_config.yml`, then set the custom domain in GitHub Pages settings.

## Pages

- **Home** — hero, programs grid, schedule link, philosophy, YouTube, Instagram strip
- **Schedule** — live Gymdesk schedule widget
- **Programs** — Gi BJJ, No-Gi BJJ, Muay Thai, Kids, Open Mat, MMA Team, Roll Like a Girl — with live-site images + pricing
  - **MMA Team** (`mma.html`) — young FLA competitive team mentored by TJ Grant. Roster: Matt "Tiger" Harnish (#1 contender 145lb), Breton "The Weapon" Maloney (FLA 135lb champ), James Richardson, Dylan "Candyman" Benjamin, Evan "ET" Thom. Links to [fightleagueatlantic.com](https://www.fightleagueatlantic.com).
  - **Roll Like a Girl** (`roll-like-a-girl.html`) — women's BJJ team program, all levels welcome
- **Instructors** — TJ Grant, Alex MacDonald, supporting coaches
- **Facility** — photos, stats, Google Maps embed
- **Members** — portal links (GymDesk)
- **Book a Trial** (`bookingDialog`) — lightbox with the Gymdesk booking widget, opened from any page

---

## Outstanding: Things That Need Fixing

### 1. Class Schedule (done)
The Schedule page embeds Gymdesk's live schedule widget, so timetable changes are made in Gymdesk.

### 2. Instagram Feed
The Instagram strip on the Home page is currently **placeholder gradient tiles** linking to the profile. Needs real post images.

**Options:**
- **Easiest:** Embed a third-party widget (e.g. [Elfsight](https://elfsight.com), [SnapWidget](https://snapwidget.com)) — copy/paste a script tag, no API key needed.
- **Proper:** Instagram Basic Display API — requires a Facebook Developer app and a long-lived access token. Token expires every 60 days unless refreshed.
- **Manual:** Replace gradient tiles with static `<img>` tags pointing to specific post media URLs — works but needs manual updates.

Account: `@grantsmartialarts`

### 3. Instagram Reels Section
There's no dedicated Reels section yet. Once the Instagram feed is connected, Reels can be pulled from the same API/widget or embedded individually via `https://www.instagram.com/reel/{id}/embed`.

### 4. YouTube Feed (done)
Channel: [@GrantsMartialArtsAcademy](https://youtube.com/@GrantsMartialArtsAcademy). The Home page player embeds the channel's uploads playlist (`UUkvBjBRaJ3fe6yvvOA5HOnw`), so new videos appear automatically.

### 5. Minor Polish
- Mobile: verify all pages look correct on small screens (iPhone SE / 375px width)
- Programs page images: confirm the 5 Wix CDN images map to the correct disciplines (order assumed from page scrape — may need swapping)
- Footer social links: currently plain text, could add Instagram/YouTube icon links
