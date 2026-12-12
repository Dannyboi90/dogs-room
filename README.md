# Dog's Room

A cozy, hand-painted living room starring Dog: a fluffy cream and seal-brown Himalayan / Scottish Fold with folded ears, blue eyes and very strong opinions.

It's a sunny afternoon. The TV is playing a singer with an oud.
Dog observes regally, loafs, naps in her playpen, kneads the sofa blanket and watches TV.
She also drinks her water, climbs the cat tree, races up the dining chair, claims the roof of her blue cube house and sometimes gets the zoomies.

**Play it:** [Dog's Room](https://room.catnamed.dog)

Part of [catnamed.dog](https://catnamed.dog), alongside [Meet Dog](https://catnamed.dog/dog/) and [Dog's Couture Atelier](https://studio.catnamed.dog). The header, footer, font and colors are shared with those pages.

## Play

- **Click things in the room:** the cat tree, her playpen, the blanket on the sofa, the laptop, the TV, her blue cube house and the dining chair.
- **Toy buttons:** sparkle ball, dangling mouse (dolphin hops), rainbow snake, ribbon wand, present bows (lick first, sniff second), paper bag, cardboard box and dinner time.
- **Pet her** by clicking her or the Pet Dog button. Pet her too many times in a row and she'll swat.
- **Music** is off by default. The button at the top right turns it on; the track loops with a soft crossfade.

Every control is a real button, so the keyboard works too (Tab, then Enter or Space).

## Run it locally

1. Open the `dogs-room` folder.
2. Double-click `index.html` to play in your default browser.

No install, no server, no account, and nothing is sent anywhere. Everything runs from these files.

Contributors can run the repeatable checks with Node.js 20 or newer:

```sh
npm ci
npx playwright install --with-deps
npm run serve
```

In another terminal, run `npm test`. Use `npm run test:static` for privacy,
asset, locale, and shared-file checks. Use `npm run test:e2e` for browser
behavior, `npm run test:a11y` for axe and reflow checks, or
`npm run test:smoke` for the focused smoke suite.

To edit in Visual Studio: **File > Open > Folder**, choose `dogs-room`, edit a file, save, then refresh the browser tab.

## How it was built

Dog's Room was built by Daniel with the help of AI tools. Daniel set the
direction, supplied reference photos, made the creative decisions and
published the site. AI tools helped with planning, code, artwork, music and
testing. Nothing was copied from existing games or films.

### Tools

The following table identifies the tools used for creative direction, artwork,
music, editing, version control and hosting.

| Tool | Role in the project |
| --- | --- |
| [ChatGPT](https://chatgpt.com) by [OpenAI](https://openai.com) | Drafted the original project brief and created the crayon drawing framed on the wall |
| [Claude](https://claude.ai) by [Anthropic](https://www.anthropic.com) | Planned the game, wrote the code, wrote the image prompts, prepared the sprites, tested the site and wrote this README |
| [Magnific](https://www.magnific.com), using Google's Nano Banana 2 image model | Generated the room painting, Dog's poses and the toys from reference photos |
| [Suno](https://suno.com) | Generated the soundtrack, *Dog's Afternoon* |
| [Visual Studio](https://visualstudio.microsoft.com) and [GitHub](https://github.com) | Editing, version control and the repository |
| [GitHub Pages](https://pages.github.com) | Hosts the live site |

### How it came together

1. **Brief.** The project started as a small side-view pixel-art room where Dog reacts to a few objects, built with plain HTML, CSS and JavaScript and no frameworks.
2. **Reference material.** Photos and videos of Dog, her toys and the living room, plus notes on her personality and habits, guided the art and behavior. Location data was removed from every photo before it was used.
3. **Art direction.** Early pixel-art and code-drawn versions were replaced with generated artwork in a soft, hand-painted animation style. Character designs and room layouts were generated as options. One of each was chosen, and the room was refined with her real furniture, toys and favorite spots.
4. **Animation and behavior.** Each pose and toy was cut out as a transparent sprite, and Dog was given a personality: naps, loafs, kneading, zoomies, licking before sniffing, and a swat if petted too much.
5. **Music.** The soundtrack was generated in Suno from a short brief and set up as a seamless loop that stays off until you turn it on.
6. **Testing and launch.** Every interaction was tested in a headless browser at desktop and phone sizes, the Git history was checked for private data, and the site was published with GitHub Pages.

### Prompts

The image prompts below are close to what was sent to Magnific, shortened for length.

<details>
<summary>Dog's character sheet</summary>

> Character design sheet for an animated film: the cat in the reference photos, drawn as a hand-painted 2D anime-style character. She is a very fluffy female Himalayan / Scottish Fold: cream and fawn coat, dark seal-brown face mask, seal-brown paws and legs, small folded ears that lie flat forward on her round head, big round blue eyes, a huge fluffy cream chest ruff, and a big smoky-brown plume tail. Keep her recognizable as this exact cat.
>
> The same cat in six poses, all facing right, evenly spaced in a 3 by 2 grid: walking with tail raised high; sitting upright with tail wrapped around her paws; loaf position; curled up asleep; lying on her back, paws in the air; sitting three-quarter view with a tiny pink tongue poking out.
>
> Style: soft watercolor-and-gouache animation look, clean thin warm-brown line art, gentle cel shading, warm soft lighting, cute and expressive but anatomically believable. Plain flat white background, no text.

Follow-up sheets used the same description for eight action poses (pounce crouch, mid-pounce leap, dolphin hop, kneading, eating, grooming, stretching, running) and for walk and run cycles.

</details>

<details>
<summary>The room</summary>

> A hand-painted background for a 2D animated film, based on the reference
> photos and seen from the side like a stage set. Warm late-afternoon sunlight
> streams through the window in soft light beams. Use rich, gentle watercolor
> and gouache details for a cozy, peaceful animation look. No people, no animals, no text.

The chosen room was then repainted with additions:

> Keep its exact style, camera angle, light, layout and furniture. Add the
> console table and round mirror, the red and black playpen, the cat tree and
> bubble bowl, the navy cube house with its fleece blanket, the two fluffy sofa
> blankets and the striped dining chair. The TV is turned on: it shows a warm stage scene of a singer in a white thobe and red-and-white shemagh, singing into a microphone while playing an oud, soft stage lights.

</details>

<details>
<summary>The toys</summary>

> Game props painted in the same soft watercolor-and-gouache style. Include the
> bear plush, sparkle ball, snake and ribbon wands, dangling mouse, present
> bows, open cardboard box and an open paper shopping bag.

</details>

<details>
<summary>The soundtrack (approximate)</summary>

> An instrumental lofi loop for a cozy, sunny afternoon: soft oud melody over warm, mellow beats, gentle and unhurried, no vocals, made to loop quietly in the background.

</details>

## Code structure

Plain HTML, CSS and JavaScript power the site. There is no runtime framework or
production build step. Development-only test dependencies are locked in
`package-lock.json`.

The following table maps the key project files and directories to their roles.

| File | What it does |
| --- | --- |
| `index.html` | The page, the toy buttons and the music toggle |
| `styles.css` | Layout, buttons and the paper texture, using the shared catnamed.dog colors |
| `site-chrome/` | The header, footer, Inter font and colors shared by every catnamed.dog site. Keep it identical to the copy in the catnamed.dog repository. |
| `js/scene.js` | The room painting, spots Dog can reach, props, particles and sunbeams |
| `js/dog.js` | Draws Dog from her painted poses and adds breathing, walking, kneading and wiggles |
| `js/game.js` | Dog's personality, the toys, petting and the music |
| `assets/room.jpg` | The room painting |
| `assets/crayon-art.png` | The framed crayon drawing on the wall |
| `assets/sprites/` | Dog's 22 poses and 8 toys and props |
| `assets/audio/` | The soundtrack |
| `favicon.svg` | The catnamed.dog tab icon |
| `LICENSE` | MIT License for the code |
| `ASSETS-LICENSE.md` | Rights notice for the artwork and music |
| `CNAME` | Tells GitHub Pages to serve the site at room.catnamed.dog (do not delete) |
| `robots.txt` | Allows public search engines to crawl the site |
| `404.html` and `js/404.js` | Locale-aware not-found page using approved translated copy |
| `tests/` | Static, browser, accessibility, privacy, locale and shared-file checks |
| `tests/shared-files.json` | SHA-256 manifest for intentionally synchronized shared files |
| `.github/workflows/quality.yml` | Pull-request quality checks; it does not deploy |

The scene is 1920 x 1072. Dog runs on a simple queue of steps (walk, pose, jump, do), handled by one animation loop, so rapid clicks never leave her stuck.

## Hosting and deployment

- The repository and the website are both public.
- GitHub Pages serves the site from the root of `main` at
  [room.catnamed.dog](https://room.catnamed.dog), with HTTPS enforced. The
  certificate renews automatically.
- DNS lives at Cloudflare: a `room` CNAME record points to `dannyboi90.github.io`, set to DNS only (grey cloud). The main catnamed.dog site is hosted separately.
- Every push to `main` goes live within a minute or two. There is no separate deploy step, so test locally first.
- Everything in the repository, including its full history, is public. Never commit anything private; the `reference` folder stays excluded.
- GitHub Pages is free for public repositories, so the site does not depend on a paid GitHub plan.

## Making changes

1. In Visual Studio, **Git > Pull** first so your copy matches GitHub.
2. For anything bigger than a typo, create a branch and make the change.
3. Run `npm test` and inspect the responsive screenshots or traces for failures.
4. Keep `paw/play.js`, `paw/play.css` and shared chrome byte-synchronized with
   their canonical source. Room’s companion currently comes from the
   `dogs-atelier` commit named in `tests/shared-files.json`. Update that
   manifest only after verifying the reviewed bytes with SHA-256.
5. Commit with a message that says what changed, push, and open a pull request.
6. Merge into `main` only when the quality workflow is green. The site updates
   automatically after that authorized merge.

Ideas go in Discussions. Bugs and confirmed work go in Issues.

## Art, music and privacy

- The room painting, Dog's poses and the toys were generated as hand-painted, anime-inspired artwork from Daniel's photos of Dog and the living room, using Magnific. The style is inspired by the general feel of hand-painted animated films; no specific characters, scenes or artwork are copied. The singer on the TV is a generic character, not a real artist.
- The framed crayon drawing was created with ChatGPT.
- The soundtrack, *Dog's Afternoon*, was generated with Suno.
- Daniel confirmed his plans with these services allow him to publish the outputs.
- The `reference` folder of original photos and videos is excluded from Git by `.gitignore` and has never been committed. Location data was removed from the copies used to generate the art.
- The only site preference is the local Room pause state. There is no account,
  cookie, analytics, upload, remote photo processing or network persistence.

## License

- **Code:** the HTML, CSS and JavaScript are released under the [MIT License](LICENSE). Fork it, learn from it, build your own pet's room.
- **Artwork and music:** everything in the `assets` folder is © 2026 Daniel Nader, all rights reserved. See [ASSETS-LICENSE.md](ASSETS-LICENSE.md). If you reuse the code, please bring your own art and music.

## Accessibility

- The scene has a text description, and a live caption narrates what Dog is doing.
- Hotspots and toys are keyboard-focusable buttons with names.
- **Pause Room** freezes Dog, toys, particles, animation time and automatic
  caption updates. The localized preference stays only in the browser's local
  storage so the same setting can be restored next visit.
- With reduced motion turned on, movement is instant, the zoomies are skipped and the effects stay still.
- Music never plays until you turn it on.
- Loading a failed or stalled image resolves to a localized status instead of
  leaving the scene permanently loading.
- The automated suite checks all ten locales with axe, keyboard and touch
  interaction, 320-to-1920-pixel layouts, and reduced motion.
- Keep new user-facing HTML, CSS and templates behind the repository's
  accessibility review gate before release.

## Known limitations

- On a phone in portrait the room is small; turning the phone sideways helps.
- Dog's poses are still images brought to life with gentle motion, not frame-by-frame animation.

## Future ideas

- Sound effects: purrs, the kibble crunch, bag rustles.
- Day and evening lighting.
- Her majestic litter-box exit.
