# sakura-clawd

Clawd, the little orange crab, moves into the sakura dreamscape.

- **Crabs in the scene**: on the shore, in the water, on the paper boat and in the sky. Click them.
- **A pet Clawd** that follows your mouse around the backdrop and sends up hearts when you click.
- **A Clawd bar** above the message box, in place of the sakura strip: Clawd beside the model and your meters (chat full, 5-hour limit, weekly limit, how long the session has run).
- **Moments**: he types along while you type, carries parcels while Claude works, dances when it's done, and naps or strolls his little playground while you rest.
- **Music**: with `sakura-spotify` playing, he puts on headphones and bops (the pet bops too), and the bar shows the song, what's up next, and ⏮ ⏸ ⏭ ♡ and volume buttons.

It needs `sakura-hanami`, the dreamscape theme. `sakura-spotify` is optional.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install sakura-clawd --marketplace robbiegothub/Claude-Sakura-Dreamscape-mods
```

From a shell instead:

```
claude plugin install sakura-clawd --marketplace robbiegothub/Claude-Sakura-Dreamscape-mods
```

In the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `robbiegothub/Claude-Sakura-Dreamscape-mods`, then **Add plugin**.

## With sakura-spotify

Clawd's bar draws the song and its buttons itself, so turn off sakura-spotify's own band so the song doesn't show twice:

```
/sp band off
```

The buttons go straight to Spotify through the Spotify connector when your Claude account has it connected, so nothing shows in the chat. Without the connector they fall back to sakura-spotify's `/sp` (those lines are kept out of the chat).

## If the bar doesn't fill the row

The app tells plugins how many columns wide the row above the message box is, not how many pixels, so Clawd guesses 9 pixels a column. On some screens a column is wider and the bar stops short of the right edge. Set **Bar width per column** (`pxPerColumn`) for this plugin in the `/plugin` menu: raise it until the bar reaches the edge (15 suits a 2880×1800 laptop screen), or lower it if the bar runs past. Each computer keeps its own value.

## Commands

- `/clawd off` hides the crabs; `/clawd on` brings them back.
