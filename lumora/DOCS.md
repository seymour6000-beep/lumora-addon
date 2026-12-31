Open Lumora from port 8080 of your Home Assistant address, for example http://homeassistant.local:8080.
The first account you create is the admin and can add the rest of the household in Settings.
Lights come from Home Assistant automatically: Devices, Add, Scan.
Your accounts and settings are saved in the add-on's data and included in Home Assistant backups.

## Weather warnings and school status (1.6.0)
The top bar shows Environment Canada warnings for Cumberland County North and Cobequid Pass, and a school pill for Cumberland County (CCRCE). The school pill reads the CCRCE website for a notice dated today. "No school closure posted" means none was found, not a guarantee, so confirm with CCRCE on stormy mornings. Holidays and PD days are not detected.

## Sky and Money tabs (2.2.0)
Sky shows the Amherst forecast (Open-Meteo, fetched by the add-on) with a sunrise and sunset arc. Money is a budget, expense and bill tracker with amounts you type in; it is saved with your other Lumora data and is visible to anyone who can sign in. It does not connect to any bank.

## Lumora on your TV (2.3)

**Sign in with a code.** On the TV choose *Sign in with a code from my phone*. A six-digit code appears. On your phone, signed in to Lumora, open Settings → *Approve a TV* and enter it. The code lasts five minutes and works once.

**Google TV / Android TV, the easy way.** Install the free *Downloader* app from the Play Store on the TV. In its address box type your Lumora address followed by `/tv.apk` (for example `192.168.1.50:8099/tv.apk`), choose Go, then Install. Lumora redirects that address to the latest TV app (`Lumora-TV.apk`, tag `tv-latest`, built automatically from `tv-android/`). Settings, Use Lumora on a TV shows the exact address to type, and `/tv` on your server shows the same steps as a page. You can also `adb install Lumora-TV.apk`. Open Lumora, type your server address (for example `192.168.1.50:8080`) or choose *Find my server automatically*. Back goes back inside Lumora; press Menu to change the address.

**Samsung (Tizen).** Open `tv-samsung/` in Tizen Studio, create a Samsung certificate, turn on Developer mode on the TV (Apps, press 12345) with your PC's IP, then *Run as Tizen Web Application*. Samsung does not allow installing unsigned apps any other way.

Chrome's *Cast* only mirrors a screen; the TV remote can't control it. Use the apps above.

## Phone alerts, rooms and cameras (2.4)

**Phone alerts.** Settings, Phone alerts. Lumora asks Home Assistant to notify your phone through the Home Assistant app (or any notify service, such as SMS). Alerts: severe weather warnings, lights left on when everyone is out, and a light offline for a minute. "Everyone out" uses the people in Home Assistant; with none set up it uses the I'm away button.

**Cameras.** Cameras that Home Assistant exposes as `camera.*` appear on the Devices tab with a picture refreshed every 2 seconds.

**Screensaver.** On a TV the clock, weather and warnings show after 5 idle minutes (Settings to change).

## Accounts, two-step sign-in and password reset

- **Admin** sees everything. **Family** sees lights, devices and automations but not Money or phone numbers (an admin can allow Money per person). **Guest** sees lights and devices only.
- Add people and choose their access in Settings, under Household.
- Two-step sign-in uses any authenticator app. Turn it on under Settings, Account.
- Forgot a password? An admin makes a one-time reset code under Household, Reset password.
- Locked out as the only admin? Turn on the **admin_reset** option and restart the add-on. A reset code for the first admin is written to the add-on log (valid 15 minutes) and that admin's two-step sign-in is cleared. Turn the option off afterwards.

## Other devices and history

Smart plugs (switch), door/motion/smoke/leak sensors (binary_sensor with a device class), thermostats (climate) and locks that Home Assistant already has can be added on the Devices tab. Automations can lock a door but never unlock one. Automations run while a Lumora page is open in a browser. Usage history (light hours and offline events) is recorded by the add-on itself.

## Automations on the server

Automations run inside the add-on, so they keep working with every browser closed. Supported triggers: set times, sunrise and sunset, door/motion sensors, locks, temperature, light left on, light offline, and home or away. Camera motion and power-cut triggers still need a Lumora page open. Turn the behaviour off with **Run on the server** at the top of the Automations tab. Automations can lock a door but never unlock one.

## Quick commands, energy and pop-out (4.2–4.3)

- **Quick commands:** press Ctrl+K (or `/`, or the magnifier button) to search pages, scenes, lights, plugs and locks. Enter runs the top result. Alt+1–8 switches pages.
- **Energy:** the History tab estimates energy from light on-time. Set watts per light and your price per kWh there. It is an estimate, not a meter reading. Export the history as CSV from the same tab.
- **Pop-out (beta):** opens a small window with lights and notifications.
- **Status lamps:** the side tab on the screen edge shows the state of your home at a glance.

## Christmas season (4.5)

From December 1 to January 5 Lumora switches to a festive theme by itself: green and red colours, falling snow (off if your device asks for reduced motion) and a garland along the top. Once, when the season starts and you are signed in, it adds three automations: Christmas lights at sunset (or 4:30 pm if no location is set), green at 8 pm, and lights off at 11 pm. Change or delete them freely. A deleted one stays deleted that year. They switch themselves off after January 5. The Christmas, Christmas tree and Christmas gold scenes are always available. To turn the theme off or on, press Ctrl+K and type "Christmas".

## Splash, logos and version (4.6)

After the Lumora splash a short "Made by Claude AI" screen plays once per browser session. The logo and icons have a 3D look. The version number is in Settings under About Lumora; it only shows on the main screen when an update is waiting.

## Light watch (4.8)

Settings, Light watch controls how Lumora spots a light that has gone offline and how it tells you:

- **Send a phone alert after:** right away, or 1, 2, 5, 10 or 30 minutes. Short drop-outs that fix themselves never alert.
- **Remind me while it stays offline:** every hour, 3 hours, 6 hours or every day.
- **Tell me when it comes back:** says how long the light was away.
- **Keeps dropping out:** warns when a light goes offline 2 to 8 times in one hour (set the count). Usually weak Wi-Fi, a loose bulb or a switch that cuts power.
- **Several lights drop together:** warns when at least half your lights (but not all of them) go offline at once. Check the router or Wi-Fi extender first. All lights offline is treated as a power cut.
- **Quiet hours:** no phone alerts between the times you choose. If a light is still offline when quiet hours end, you get one alert then.
- **Lights to watch:** switch a light off here if you unplug it on purpose. It then never alerts or shows in notifications.
- **Health report:** per light, how much of the last 7 or 30 days it was online, how many drops, the longest outage and the last drop.

Phone alerts need the Phone alerts settings and keep working with the page closed.

## Pop-out window (4.9)

The pop-out is a small window with your notifications and lights. Open it from the Today panel, the Lights heading, or Ctrl+K. It shows the time and how many lights are on, has an All lights off button, and remembers its size and position. Automations keep running in the main window only, so nothing fires twice. Allow pop-ups for Lumora if your browser blocks it.

## Google Home and Alexa (4.10)

Settings, Google Home and Alexa. Your lights are already Home Assistant entities, so Google Home and Alexa can control them through Home Assistant. Lumora's part is to share your scenes: every few minutes (and whenever you change a scene) it creates a scene in Home Assistant for each Lumora scene, named `scene.lumora_evening`, `scene.lumora_movie`, `scene.lumora_all_off` and so on, including scenes you made yourself. Turn this off with *Share my scenes with Home Assistant*. These scenes are recreated after Home Assistant restarts.

You still do the one-time link between Home Assistant and Google or Amazon. The page lists the steps. The easy route is Home Assistant Cloud (Nabu Casa, paid). A free manual route exists but needs a Google developer project or an Alexa skill. In Home Assistant, Settings, Voice assistants, expose your lights and the Lumora scenes. Lumora does not talk to Google or Amazon itself and cannot check that the link works.

The server address is shown at the bottom of Settings.

## Lumora for Windows (4.11)

A desktop app for Windows. In Lumora, Settings, *Lumora for Windows* has the download button (or open `/desktop.exe` on your server). Run `Lumora-Setup.exe`; Windows may warn because the app is not signed (More info, Run anyway). `Lumora-Portable.exe` runs with no install.

Open the app and choose *Find my server automatically*, or type your server address (shown at the bottom of Settings). Sign in once; it remembers you. It stays in the system tray, shows Windows notifications for new warnings (light offline, power cut, weather warnings), has an always-on-top pop-out window (`Ctrl+Shift+P`), can start with Windows, and updates itself. `Ctrl+Alt+L` shows or hides it from anywhere. Right-click the tray icon for its options. GitHub builds the app from the `desktop/` folder of this repository.

## Lumora 6.0

- **Home screen**: room cards that toggle a whole room and show its colour, plus a strip with lights on, power use, cameras and mode.
- **Automations**: every rule shows trigger, conditions and actions as chips, a "Check now" dry run, a History button, and a plain-words preview while you build.
- **Security**: choose Off, Home or Away on the Security card. Doors and windows start an entry countdown (default 20 seconds, 0 to 120 in settings). When the alarm sounds, the add-on sends a phone alert (using Phone alerts settings) and flashes the lights red until you silence it, then restores them. Away also watches motion sensors and unlocked locks. The timeline lists motion, doors, locks and alarms. Camera motion reaches the alarm only while a Lumora page is open. Cameras with a live picture get a Save snapshot button (Aosu battery cameras have none).
- **Core**: the app opens instantly from a saved copy and refreshes in the background, shows an offline notice, and the front-end source lives in `src/`.

## Lumora 6.1

- **Sleep mode**: a Sleep button on the Bedroom card (change the room in Settings, Lights and rooms) fades that room to a dim warm light and then off. The fade is run by the add-on, so it carries on with the page closed and resumes if the add-on restarts. You can also set a bedtime and Lumora starts it by itself.
- **Music and Spotify**: the Music card shows any media player Home Assistant knows, with Spotify first. Add the Spotify integration in Home Assistant (Settings, Devices and services, Add integration, Spotify). Playing music needs Spotify Premium. Lumora never sees your Spotify password. You can paste a Spotify playlist, album or song link to play it.
- **Bluetooth**: Settings, Connections, Bluetooth finds and connects to nearby devices from Chrome, Edge or the Windows app (the page must be on HTTPS or this computer). A web page cannot announce itself over Bluetooth, so other devices will not see Lumora in their lists. Making Lumora discoverable would need Bluetooth access on the Home Assistant computer, which Lumora does not have.
- **Status lights**: green is good, yellow is a warning, red is an issue. A light turning red beeps for 5 seconds (browsers only allow sound after you have tapped the page once). Turn it off in Settings, Alerts and sound, Status lights.
- **Settings** are now in eight topics: Account and people, Home and look, Lights and rooms, Devices and cameras, Alerts and sound, Connections, Screens and apps, System and backup. Searching looks across all of them.

## Lumora 6.1.1

- **Colours stick**: the colour you pick is held while the bulb catches up, and a brief "no colour" report from Home Assistant is ignored.
- **New More page**: the main page is now just lights and cameras. The alarm, music, sleep mode and other devices (plugs, sensors, locks, thermostats) are on the More tab.
- **Layout fixes**: switches no longer stretch, Settings panels keep a readable width on wide screens, and the camera, sleep and Spotify cards fit on phones.

## Lumora 6.2: more automations

- **New triggers**: every so often (every N minutes), the alarm goes off, sleep mode starts, sleep mode finishes. These run on the add-on, so they work with every browser closed.
- **New steps**: start sleep mode, control the music (pause, play, next, previous, volume), arm the alarm. Automations can arm the alarm in Home or Away but never switch it off, the same way they can lock a door but never unlock one.
- **New conditions**: only on certain days, only if a light is on (or every light is off), only if the alarm is armed (or off).
- **Wait between runs**: set a number of minutes in the builder and the automation will not run again until that time has passed. Handy for motion triggers. Running it by hand always works.
- **Duplicate**: copies an automation, switched off, so you can change it.
- **Messages** can include {light} (the light that triggered it), {time} and {rule}.
- **Ideas**: seven new starting points in the Automations page.

## Lumora 6.2.1

- **Full screen**: a Full screen button sits next to Search (browsers that support it). While in full screen, an **Exit full screen** button stays at the top of the page. It dims after a few seconds and returns when you move the mouse or touch the screen. Esc and F11 still work too. A browser cannot leave an F11 full screen by itself, so there the button reminds you to press F11. The Windows app leaves full screen directly.

## Lumora 6.2.2

- **Left side bar removed**: pages now use the full width. The status lights are no longer shown. A red problem still beeps for 5 seconds if "beep for red" is on in Settings, Alerts and sound. Problems still appear in the notifications list on the main page.

## Lumora 7.0

A full visual rebuild. All styling was deleted and redrawn: a new top bar, six new looks (Nocturne, Daylight, Ember, Lagoon, Porcelain, Mono), new fonts (Familjen Grotesk and Atkinson Hyperlegible, loaded from the internet) and redesigned pages. Your lights, rooms, automations, security, music, sleep and settings are unchanged. The old left side bar and bottom dock are gone. The status lamps are hidden, but the alert beep still works.

## Lumora 8.0

A new midnight look: soft glass cards, a violet glow and the Poppins font. The top tabs are replaced by a floating dock, where glossy icons for each page stand on a glass shelf. The page you are on lifts up, shows its name and has a dot under it. On phones the icons shrink so all nine fit on one row. Your lights, automations, security, music, sleep and settings are unchanged.

## Lumora 8.0.1

Automation cards no longer squeeze their text on phones; the switch and buttons wrap onto their own line.

## Lumora 8.1

The page no longer scrolls: Lumora fills the screen and the dock sits in its own band, so it covers nothing. Devices, Automations, Apps, More and Money are laid out in side-by-side panels; a panel scrolls only if it has more than fits. The weather moved next to the logo. The Exit full screen button is styled again.

## Lumora 8.2

Cameras are removed from the app (the Cameras section, tile and camera warnings). The top-bar weather, warning and school chips fit on one line, and a few cut-off texts were fixed (Overview tiles, room cards, dock labels on phones). The Exit full screen button sits under the top-right buttons.

## Lumora 8.2.1

Alignment pass: buttons that went blank in the light looks are fixed, the school-closure icon is the right size, scene buttons wrap instead of being cut off, and the sunrise/sunset, ring and column positions line up.

## Lumora 8.2.2

The scene buttons, All lights off, I am home / I am away and Scan for devices are the same height and in line.

## Lumora 8.2.3
- Removed the round lights-on counter at the top of Devices (the Lights on tile shows the same number).
- The dock icon you click no longer grows a dark block underneath it.
- The start-up screen no longer mentions cameras.
- Fixed the dark square that flashed over a dock icon while you held the click.

## Lumora 8.3
- Camera leftovers removed: no camera brands in Apps, no camera-motion triggers or camera ideas in Automations; old camera-motion automations are cleared.
- Days buttons in the automation builder sit in one even row.
- Weather chip has no empty gap when weather is unavailable.
- The current dock icon glows in its own colour; room, automation and idea cards lift slightly on hover.
- The Add your own link form in Apps has proper spacing.

## Lumora 8.3.1
- The bell works: it opens a Notifications dropdown with the current alerts and a switch for pop-up alerts, and shows a dot when something needs attention. (Before, pressing it made the button jump out of place, so the click was lost.)
- The right-hand panel is a small calendar dropdown under its button; the clock, date, sunrise and notifications it repeated are gone from it.
- The Update available message floats at the top right (bottom on small screens) so toasts can't cover it.
- Top-bar weather, warning and school chips are frosted glass again.
- The Made by Claude AI screen plays every time Lumora opens, and both start-up screens match the midnight look.
- A shadow from the hidden offline bar no longer shows at the top edge.

## Lumora 8.4
- **YouTube alerts.** When Autoauctionrebuilds or conflictnerd upload a video today, a message pops up in the bottom-left corner, beeps twice once, and stays until you press ✕. Add or remove channels, turn the beep off, send a test or check now in Settings > Alerts and sound > YouTube alerts. The Lumora server reads each channel's public upload feed (no key needed) and checks every 10 minutes. It needs internet access from the add-on; thumbnails load from i.ytimg.com.
- The update reload countdown is one ring with the seconds inside the update message, in the bottom-right corner. The duplicate countdown pop-up at the top is gone.

## Lumora 8.5
- Five new dark backgrounds: Carbon fibre, Black marble, Deep sea rays, Galaxy swirl and Moon ripples (Settings, Home and look, Background).
- Fixed: the Background setting had no visible effect since 8.0 because a solid fill covered it. All backgrounds show again.
- Christmas season turns on by itself at midnight on December 1 and stays on until January 5. Turning it off only lasts for that season, so it comes back next December 1.

## Lumora 8.5.1
- City at night background redone: starry sky with a moon, a glowing horizon, three layers of buildings with small warm and cool windows, and blinking red tower lights.

## Lumora 8.6

Every older background was redrawn: Soft glow, Dots, Contours, Triangles, Honeycomb, Circuit board, Blueprint, Film grain, Mountains, Sunset, Stripes, Checkerboard, Glass grid, Mesh, Aurora, Flow, Stars, Lights, Fog, Nebula, Ocean, Synthwave, Bokeh, Lava lamp, Spotlight, Plasma, Prism, Snow, Rain, Fireflies, Embers, Digital rain, Bubbles and Star warp. Patterns follow your accent colour so they also work on light designs.

## Kindlewick 9.0

Lumora is now Kindlewick, with a new animated flame logo. Only the visible name changed: the add-on slug (`lumora`), your saved data, sign-ins and Home Assistant scene names (which start with "Lumora") are untouched, so the update installs over your existing copy. Also fixed: automation switches show their correct state when the page opens.

## Kindlewick 9.1

New: **What to wear**. The weather chip at the top shows a short suggestion, and the Sky page has a What to wear card with the full list, based on how cold it feels, wind, rain or snow, and the day's temperature swing. Fixed: the sun arc on the Sky page was drawn as a solid black shape since 7.0.

## Kindlewick 9.1.1

What to wear now uses Canadian wording (toque, mitts, winter boots), and a few labels use Canadian spelling (colour, favourites).

## Kindlewick 9.2

Each light card has its own on/off switch; the bulb picture no longer toggles the light. Lights can fade on and off: choose 1, 2, 4 or 8 seconds (or Off); the default is 4 in Settings, Lights and rooms. Fading is sent to Home Assistant as a transition, so the bulb or its integration must support it.

## Kindlewick 9.2.2

Fading now works on every bulb. A bulb that reports it can fade by itself gets a normal Home Assistant transition. Any other bulb (many integrations cannot fade) is faded by Kindlewick, which steps the brightness up or down over the chosen time and turns the light off at the end.

## Kindlewick 9.2.3

Smoother software fades (up to 8 brightness steps a second, on an even-looking curve). Only switching a light on or off fades now; dragging a slider or picking a colour no longer starts a slow fade.

## Kindlewick 9.2.4

Bug fixes: long light names wrap to two lines instead of being cut off, and the demo music artist name is back to normal.

## Kindlewick 9.2.5

Fixed: fading a light on or off could change its colour. The last colour is remembered and sent with every fade step.

## Kindlewick 9.3

**Light groups.** Each light card has a Group button: choose Add, name the group, Save. Groups appear in a row above the lights; tap one to turn all its lights on (tap again when they are all on to turn them off). A light can belong to several groups. Room Turn all on/off now fades and sends all lights at once. Fades are smoother (more steps a second, gamma curve, short per-step transition hint).

## Kindlewick 10 (Hearth)
A warmer look across the app: new palettes, Fraunces and Nunito type, rounded shapes, a new icon set (dock included), illustrations for empty states, friendlier wording ("routines" instead of "automations"), a tidier Devices page, a bigger weather card, a fix for the bell list closing when you tap How to fix, and What to wear on the Devices card with Canadian wording.

## Kindlewick 10.0.1
Small fixes: no more stray "Transition was skipped" problem entries, and Settings, Health now shows where a background error happened.

## Kindlewick 10.0.2
YouTube alerts skip Shorts and any video 6 minutes or shorter.

## Kindlewick 10.0.3
Lights switched on from Alexa after a fade-off return to their old brightness. Rooms and groups have an auto-off timer. Fixed an error when tapping a group button.

## Kindlewick 10.1
Light effects: presets (Candle, Fireplace, Breathe, Sunset, Ocean, Aurora, Twinkle, Rainbow, Party), Christmas presets (Christmas, Candy cane, Snowy night) and a custom effect. They run on the server and stop when the light is turned on, off or dimmed by hand.

## Kindlewick 10.1.1
The Effects button sits beside the Group button on each light.

## Kindlewick 10.2
Smoother light effects (colours glide about five times a second) and a new music-box start-up sound, with Soft swell still available in Settings.

## Kindlewick 10.2.1
The start-up sound is quieter.

## Kindlewick 10.3
- Effects return the light to its normal look when turned off or stopped.
- "Off in N min" countdown on lights and groups with a timer.
- New Christmas look and calmer pop-ups.
- New Screen resolution setting: Automatic, 1080p, 1440p, 4K, 8K.

## Harbour 11.0

Kindlewick is now **Harbour**. Only the visible name changed: the add-on slug (`lumora`), your saved data, sign-ins and the Home Assistant scene names (which start with "Lumora") are untouched, so the update installs over your existing copy. Authenticator apps you already set up keep working; new two-step setups show "Harbour".

- **New look:** a lighthouse logo, Bricolage Grotesque and Inter fonts, and the new Harbour design. On first open Harbour picks the Harbour design (or Sea glass if your device is in light mode). You can switch back any time in Settings, Home and look.
- **Upgraded dock:** one glass shelf with an All lights off button, what's playing, the time, the temperature and how many lights are on. Activity shows a count of alerts and Sky shows a ! during a weather warning. On phones the extras are hidden so the icons still fit on one row.
- **24 designs:** new ones are Harbour, Northern lights, Sea glass, Maple, Blizzard, Lighthouse, Driftwood and High contrast. Kindlewick's are kept, plus Midnight glass, Hearth and Snowy Christmas. **Follow my device** switches between your last light and dark design.
- **Seasons:** besides Christmas, Valentine's (Feb 10–14), St. Patrick's (Mar 14–17), Easter (Good Friday to Easter Monday), Canada Day (Jun 28–Jul 1) and Halloween (Oct 24–31) change the accent colours by themselves, and New Year's Eve and Day turn them gold. Turning the Christmas theme off also skips the New Year gold that season; the other seasons still come.
- **10 new backgrounds:** Fundy tides, Lighthouse beam, Northern lights curtain, Sea glass, Falling maple leaves, Rain on the window, Frost crystals, Snow globe, Harbour at night and Crackling fireplace.
- **Snooze** pop-up alerts and beeps from the bell (1 hour, 4 hours, until 7 am). Phone alerts still go out.
- Sounds play at 40% of your volume from 10 pm to 7 am.
- Ctrl+K finds settings as well as pages, scenes and lights.

The Windows and TV apps still show their old names until they are updated. The front-end changes live in `src/harbour/` (`apply.py` turns the 10.3 page into Harbour).

## Harbour 11.0.1

- Fixed: picking a design while **Follow my device** was on was undone straight away. The design you pick is now used and kept for that time of day.
- Fixed: turning Christmas off kept Valentine's, Easter and the other seasons off for good. It now only lasts for that Christmas.
- Fixed: Nocturne and Hearth looked the same. Nocturne is back to its own navy and amber look.
- Fixed: on a TV the remote help bar sat on top of the dock and the bottom of each page was hidden behind it.
- The page opens in Harbour colours straight away instead of flashing the old ones.
- The Windows app has the lighthouse icon on the taskbar, Start menu, tray and its sign-in screen. It updates itself once GitHub has built it (about 10 minutes).

## Harbour 11.0.2

- **HD logo:** a more detailed lighthouse with a glowing lamp, light beams, a night sky, a rock and waves. It is drawn as a vector, so it stays sharp at any size, from the header to a 4K TV. The home-screen icons, the Windows taskbar and Start menu icon (up to 256 × 256) and the Windows app's own window icon (1024 × 1024) are all made from it. The browser tab and the smallest taskbar sizes use a simpler lighthouse so they stay clear.
- Fixed: the logo sat small inside Kindlewick's old orange badge. It now shows full size on the start-up screen, sign-in and top bar.

## Harbour 11.0.3

- Fixed: since December 1 the app added three Christmas routines by itself (all lights on in red at sunset, all switched to green at 8 pm, all off at 11 pm). They acted on every light in the house, and deleting them didn't stick because each phone, computer or TV added them again. Harbour no longer adds them, and the ones already added are switched off once when the add-on updates. They stay in Routines, so you can switch any of them back on, and they won't be switched off again.

## Harbour 11.1.0

- Your car: with the FordConnect Query (or FordPass) integration in Home Assistant, `GET /api/vehicles` gives fuel, range, locks, doors, windows, tires and mileage to signed-in family and admins. Alloy shows it. Read only; the VIN and the location are never passed on.
- A TV or PC linked with a code stays signed in for as long as it's used. Before, it was signed out 30 days after linking.
