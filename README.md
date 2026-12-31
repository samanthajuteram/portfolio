# Samantha Juteram, portfolio

An Old Hollywood movie theater, built with React, Vite and Meta's Astryx design system.

## Run it
```
npm install
npm run dev
```

## Put it online
**Vercel:** push this folder to a GitHub repo, then choose Add New > Project at vercel.com and import it. It detects Vite by itself.
**Netlify:** the same, with build command `npm run build` and publish folder `dist`. Or run `npm run build` and drag `dist` onto app.netlify.com/drop.

## Change things
All the words, links and projects are in `src/content.ts`.
- **Resume:** replace `public/Samantha_Juteram_Resume.pdf`, keeping the same name.
- **Poster art:** put images (2:3, about 1000x1500) in `public/art/` and add `art: './art/name.jpg'` to a project.
- **Opening clip:** put an MP4 (16:9, silent, under about 5 MB) in `public/art/` and set `heroVideo`.
- **Colors:** `src/theme.ts` and the first line of `src/site.css`.

## Higgsfield prompts
Shared style: 1940s American movie poster, painted gouache and lithograph texture, rich shadows, visible brushwork, no text, no logos, no recognizable people or characters, vertical 2:3.
1. **The Price of Departure:** a silver propeller airliner climbing past a huge gold sun over an art deco skyline, teal night sky with radiating rays, empty sky in the top quarter.
2. **The Week That Got Away:** film noir city at night whose seven skyscrapers are made of glowing calendar blocks, one red block tumbling past a clock-faced moon, navy with yellow windows, empty sky at top.
3. **Nine Lives O'Clock:** a sly black cat whose round face is a cream clock dial, tail swinging like a pendulum, burnt orange sunburst, room at top and bottom.
4. **Drive for Show:** low view of a golf ball on a red tee, dotted flight path over rolling hills to a distant flag, low orange sun, room at top left.
5. **Turn It Up:** a vintage chrome microphone alone on stage in a hard spotlight, rings of magenta and coral sound radiating outward, room in the lower third.
6. **Opening clip (16:9, 5 seconds, seamless loop):** slow push toward deep red velvet curtains in a grand 1930s movie palace, dust drifting through a warm projector beam, no people, no text.
