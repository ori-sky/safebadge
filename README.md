# Safe Badge

Twitch has enabled Gen AI training on all accounts by default. Viewers have no
way of disabling this on streams they're watching, so if a streamer has not
turned this off, all chat messages may be used for AI training.

Safe Badge does several things.


# Website

For streamers, it gives you a way of acknowledging that you've disabled Gen AI
training. By clicking the link at safebadge.ori.mx, you acknowledge that you
have disabled training.

# Browser extension

For viewers, the browser extension shows a badge beside every streamer who
claims to have opted out of Gen AI training. This is done in two ways:

1. A lookup is sent to the Safe Badge database, which returns true if the
   streamer has claimed to have opted out.
2. A lookup is sent to Twitch to retrieve the streamer's current stream tags.
   If any of them match one of the tags in a big list of recognized tags, then
   that is also treated as the streamer claiming to have opted out.

## Build

```
npm ci
npm run build
```

# AI stream summaries

Safe Badge optionally disables AI stream summaries from appearing on Twitch.
