# Lil's 21st Secret Vault

A mobile-first, one-page birthday puzzle site for Lilly. It has 21 sequential secrets, collectible stickers, affectionate meme moments, five date coupons, and a final letter that reveals one paragraph at a time.

## Preview in VS Code

Install the **Live Server** extension by Ritwick Dey, open this folder, and click **Go Live**. Open the shown local address in a browser.

## Customize later

- All puzzles, rewards, and final-letter wording live in `script.js` inside the `secrets` array and `showLetter()`.
- Optional personal memes/GIFs can be added later by replacing an emoji in the matching secret with an `<img>` element and a local image path.
- This needs no packages or build step.

## Temporary public link

With Live Server running on port 5500, run this in the VS Code terminal after installing Cloudflare `cloudflared`:

```powershell
cloudflared tunnel --url http://localhost:5500
```

Send the resulting `trycloudflare.com` URL. Keep the laptop, VS Code, Live Server, and tunnel terminal running while she views it.
