# Haadu Hase (ಹಾಡು ಹಸೆ)

Traditional Havyaka songs with their lyrics and recordings, arranged by occasion and region (Sagara, Sirsi, Kumta-Honnavara), for learning and singing along.

It is a plain static site with no build step.

- `index.html`: the site
- `songs.js`: all the songs
- `audio/`: your own recordings

## Add a song

1. Open `songs.js` and copy one `{ ... }` block. The notes at the top explain each field.
2. Fill in the title, occasion, region, recording link and lyrics in Kannada. The English-letter version is made automatically.
3. For your own recording, put the MP3 in `audio/` and use `link: 'audio/songname.mp3'`.
4. Commit the change.

## Preview on your computer

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Host on Cloudflare Pages

Connect this repository to a Pages project. Leave the build command empty and set the output directory to `/`. Every commit to `main` updates the site.

## Credits

Recordings belong to their singers and publishers. Ask permission before adding someone's recording, or lyrics copied from a book or website.
