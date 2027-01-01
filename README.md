<p align="center"><img src="images/startup.gif" width="300" alt="The Sidelight name lighting up on a small round screen"></p>

# Sidelight™

**Live hockey on your desk.** Sidelight turns a small round touch screen into a live hockey scoreboard for your NHL team: the score, the clock, every play on the rink, and a goal light when your team scores.

It is free. You need one ready-made board, a USB cable and about ten minutes. There is nothing to solder and no code to write.

### [Install Sidelight from your browser](https://bgibson01.github.io/sidelight/)

| Goal light | Every play on the rink |
|:---:|:---:|
| <img src="images/goal.gif" width="300" alt="A power play goal: the puck hits the net, GOAL! lights up, then the new score and the scorer"> | <img src="images/rink.gif" width="300" alt="The puck moving across a small rink, then a save by the goalie"> |
| **One wheel for everything** | **A kaleidoscope for the intermission** |
| <img src="images/wheel.gif" width="300" alt="A finger turns the round menu: matchup, schedule, standings, roster, settings"> | <img src="images/kaleidoscope.gif" width="300" alt="Kaleidoscope patterns in red, rainbow and ice blue"> |

*Goal and rink: real plays from Penguins at Hurricanes, December 26, 2026. These pictures use team letters. Your Sidelight downloads the team logos for itself.*

## What it does

- **Live games:** score, clock, shots, power play countdown, and where on the ice each play happened
- **Goal light:** the scorer, the time and the new score when your team scores
- **Between games:** a countdown to the next one, the full season, standings, and the roster with photos
- **No spoilers:** hold everything back to match your TV, or hide scores until you tap
- **All 32 teams:** switch on the device, and the colors change with the team. [Pick yours on the install page](https://bgibson01.github.io/sidelight/) to see it.

## What you need

- The [**Waveshare ESP32-S3-Touch-AMOLED-1.43**](https://www.waveshare.com/esp32-s3-touch-amoled-1.43.htm), a round touch screen board. Check the full name before you buy: the **1.43C** and the **ESP32-C6** version look almost the same, but Sidelight does not work on them. If you plan to print the stand, get the version without the metal case.
- A USB-C cable that carries data, not only power
- A computer with Chrome or Edge, for installing
- 2.4 GHz Wi-Fi

## Print the stand

<img src="images/stand-front.webp" width="300" alt="Sidelight in its black printed stand, showing a live game with the rink">

It leans back 20 degrees, and washers or quarters hidden in the base keep it from sliding when you tap. It prints without supports in about three hours.

**[Get the stand on MakerWorld](https://makerworld.com/en/models/3970947)**: the files, the parts list and the building steps, free.

## Install

1. Plug the board into your computer.
2. Open the [install page](https://bgibson01.github.io/sidelight/) in Chrome or Edge and press **Install Sidelight**.
3. Pick the board from the list. It is often called "USB JTAG/serial debug unit".
4. Wait until it says it is done, then unplug the board and plug it back in.

Installing erases everything on the board, including old settings.

## First start

1. Scan the code on the screen with your phone to join the Sidelight's own Wi-Fi.
2. Scan the second code to open the Wi-Fi page, and pick your home Wi-Fi. If the page is already open, skip this code.
3. Pick your team on the Sidelight: slide a finger round the edge, then tap.

## Using it

- **Tap the score** or swipe left for the menu wheel. Tap its middle or swipe right to go back. Turn the wheel with a finger round the edge.
- **Match your TV:** Sidelight can be ahead of your broadcast. Open Settings, TV delay, **Match my TV** and follow the screen.
- **Kaleidoscope:** on the score screen, slide a finger round the edge, one and a half circles.
- **The BOOT button:** press it to go back to the score. Hold it for 2 seconds and let go to see the goal light. Holding it for 10 seconds makes your Sidelight forget its Wi-Fi; it counts down on the screen first.

## Questions

**The browser does not find the board, or says "No compatible devices found".** Try another cable first. Many only carry power, and the screen lights up either way. Then hold the BOOT button while you plug the board in, let go, and try again.

**It keeps losing Wi-Fi.** The board has a small antenna. Move it closer to the router.

**How do I change the Wi-Fi?** On the Sidelight, open Settings, then Wi-Fi. **Add network** joins a new one. It remembers the last five, and **Switch network** changes between them.

**Does it update itself?** Yes. [See what's new](CHANGELOG.md). It looks for a new version once a day and installs it at night. If a new version does not run well, it goes back to the old one.

**What does it send?** Nothing about you. No account, no ads, no data sold. After setup your Sidelight asks once whether it may be counted. If you say yes, it says hello once a day with three things: a random number, its version and your team. That is how I know how many are out there. Say no and it sends me nothing, and everything works the same.

The details: the random number is made only for this, and goes to my own small counter (hosted at Cloudflare). Internet addresses are not kept. If you switch counting off on the settings page, the number is deleted. If your Sidelight is not used for 90 days, it is deleted too. The install page counts visits, clicks on Install and which site people came from (such as Reddit), only as totals and without cookies. Your Sidelight fetches game data, logos and photos from the league, the time from public time servers, and new versions from GitHub. While connecting to Wi-Fi it also opens a small Google test page to check for internet. Your Wi-Fi password stays on the device.

**Other sports?** Hockey first. Basketball, baseball and football are planned as free updates.

**Something is wrong or missing, or you have an idea.** [Tell me here](https://bgibson01.github.io/sidelight/contact.html), no account needed, or open an issue. Say what you saw and when. I read everything, but can't always reply.

## License and credits

Sidelight is free for personal use, and a device with it makes a fine gift. You may not sell it, use it for business, or share copies elsewhere. One that came ready built from me may be resold. It is not open source: this page has the ready program, not the code. See the [license](LICENSE.txt) and the [work by others it is built on](CREDITS.txt).

Sidelight is a fan project. It is not affiliated with, endorsed or sponsored by the National Hockey League or any of its teams. Team names and logos belong to their owners. It depends on the league's public game data, which could change or stop.
