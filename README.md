# Grant's Martial Arts Academy — Site

Static site for [grantsmartialarts.ca](https://www.grantsmartialarts.ca). Mobile-responsive, no framework. GitHub Pages builds it with Jekyll on every push to `main`, so there is no build step.

- One HTML file per page (`schedule.html` is served at `/schedule`), each starting with its title, Google description and address.
- `_layouts/default.html` holds the shared page shell; `_includes/` holds the menu, footer and booking lightbox.
- **Look:** the site is laid out like the gym: white wall, black pads, blue mat. Buttons are pills, photos have rounded corners, and flame orange is only used for booking a free trial. `_includes/mark.html` is the logo as a vector. The logo is always black and red, never white, so put it on a light background.
- **Header video:** `video/hero.mp4` on the Home page is a placeholder made from photos. To replace it, keep the same file names and update `images/hero-poster.webp`, the still shown while it loads.
- **Photos:** use real photos of the gym and its people. `page-mma` and `page-facility` are frames from the gym's YouTube channel.
- `pricing.html`, `trial.html` and `contact.html` forward addresses from the old Wix site.
- **Launch:** delete `noindex: true` from `_config.yml`, or Google will never list the site.
- **Moving to grantsmartialarts.ca:** change `url` and `baseurl` in `_config.yml`, then set the custom domain in GitHub Pages settings.

## Pages

- **Home** — hero, hours, programs, philosophy, coaches, YouTube, map
- **Schedule** — live Gymdesk schedule widget
- **Programs** — Gi BJJ, No-Gi BJJ, Muay Thai, Kids, Open Mat, MMA Team, Roll Like a Girl — with live-site images + pricing
  - **MMA Team** (`mma.html`) — young FLA competitive team mentored by TJ Grant. Roster: Matt "Tiger" Harnish (#1 contender 145lb), Breton "The Weapon" Maloney (FLA 135lb champ), James Richardson, Dylan "Candyman" Benjamin, Evan "ET" Thom. Links to [fightleagueatlantic.com](https://www.fightleagueatlantic.com).
  - **Roll Like a Girl** (`roll-like-a-girl.html`) — women's BJJ team program, all levels welcome
- **Instructors** — TJ Grant, Alex MacDonald, supporting coaches
- **Facility** — photos, stats, Google Maps embed
- **Photos** — class photos picked from the gym's [Google Drive folder](https://drive.google.com/drive/folders/1hI0W6onc9oTOO9R14w50RNMfIADLertI). To add or remove one, edit `_data/photos.yml` and run `scripts/get-photos.sh`. Changes in Drive don't reach the site on their own.
- **Members** — portal links (GymDesk)
- **Book a Trial** (`bookingDialog`) — lightbox with the Gymdesk booking widget, opened from any page

---

## Outstanding: Things That Need Fixing

### 1. Class Schedule (done)
The Schedule page embeds Gymdesk's live schedule widget, so timetable changes are made in Gymdesk. Gymdesk is the source of truth: when it changes, also update the hours on Home, the class days and coaches on the program pages, coach days on Instructors, the open mat time on Programs and the midday times on Facility.

### 2. Instagram Feed
The placeholder Instagram tiles were removed; the Home page links to `@grantsmartialarts`. A live feed could be added with a widget such as [Elfsight](https://elfsight.com) or [SnapWidget](https://snapwidget.com).

### 3. Instagram Reels Section
There's no dedicated Reels section yet. Once the Instagram feed is connected, Reels can be pulled from the same API/widget or embedded individually via `https://www.instagram.com/reel/{id}/embed`.

### 4. YouTube Feed (done)
Channel: [@GrantsMartialArtsAcademy](https://youtube.com/@GrantsMartialArtsAcademy). The Home page player embeds the channel's uploads playlist (`UUkvBjBRaJ3fe6yvvOA5HOnw`), so new videos appear automatically.

### 5. Photos Needed
- Roll Like a Girl has no photo of the women's team, so it shows the logo instead
- BJJ and no-gi would benefit from sharper, larger photos
