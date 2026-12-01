N6=[
 "Lumora 6 is the biggest overhaul so far, built in four parts.",
 "Home screen: rooms are cards. Tap one to switch every light in it, see how many are on and how bright, and use Show lights to look at just that room. A strip under the clock shows lights on, power in use, cameras and home or away.",
 "Automations: every automation shows as a flow of trigger, conditions and steps. Check now tells you whether it would run right now and why, History lists its recent runs and skips, and the builder shows what you are making in plain words.",
 "Security: a new card on the home screen with an alarm that has Off, Home and Away modes. Doors and windows get an entry delay with a countdown, motion counts when you are away, and when it sounds the server sends a phone alert and flashes the lights red until you silence it. A timeline lists camera motion, doors, locks and alarms, and cameras with a picture can save snapshots.",
 "Faster and sturdier: Lumora opens instantly from a saved copy and refreshes it in the background, shows a notice when you are offline, and the source is now kept in the add-on repository as separate files with a build script.",
]
import json as _j
rep("'5.0.0':{t:'Welcome to Lumora 5'","'6.0.0':{t:'Welcome to Lumora 6',items:"+_j.dumps(N6)+"},\n  '5.0.0':{t:'Welcome to Lumora 5'")
N601=["Fixes: silencing the alarm while the lights are still flashing now always restores them, and they are restored even if the add-on restarted during an alarm.","The automation builder no longer scrolls sideways on a phone, small buttons are easier to tap, and the logo no longer repeats internal ids."]
rep("'6.0.0':{t:'Welcome to Lumora 6'","'6.0.1':{t:'Lumora 6.0.1',items:"+_j.dumps(N601)+"},\n  '6.0.0':{t:'Welcome to Lumora 6'")
rep("APP_VERSION='6.0.0'","APP_VERSION='6.0.1'")
N61=["Sleep mode: a Sleep button on the Bedroom card fades the room to a dim warm glow and then off. Choose the room, the fade time and an optional bedtime in Settings. On the add-on it carries on with the page closed.","Spotify and music: a Music card with play, skip, volume, shuffle, where to play, and a paste-a-link box. It uses Home Assistant's Spotify integration, and Settings has the steps.","Bluetooth: a Bluetooth light on the left, and a Settings page to find and connect nearby devices from Chrome, Edge or the Windows app. A browser cannot make Lumora discoverable to other devices.","The left lights now follow one rule: green is good, yellow is a warning, red is an issue. A red light beeps for 5 seconds, and you can turn that off.","A new dock with labels, a new look for the left lights, and Settings sorted into eight topics: account, home, lights, devices, alerts, connections, screens and system."]
rep("'6.0.1':{t:'Lumora 6.0.1'","'6.1.0':{t:'Lumora 6.1',items:"+_j.dumps(N61)+"},\n  '6.0.1':{t:'Lumora 6.0.1'")
rep("APP_VERSION='6.0.1'","APP_VERSION='6.1.0'")
N611=["Colour changes now stick: Lumora keeps the colour you picked while the bulb catches up, ignores a bulb that briefly reports no colour, and no longer drifts to a slightly rounded colour.","The main page is now just your lights and cameras. A new More page holds the alarm, music, sleep mode and your other devices (plugs, sensors, locks and thermostats).","Cleaner layout: switches keep their proper size everywhere, Settings panels no longer overlap or stretch on very wide screens, and the camera, sleep and Spotify cards fit on phones."]
rep("'6.1.0':{t:'Lumora 6.1'","'6.1.1':{t:'Lumora 6.1.1',items:"+_j.dumps(N611)+"},\n  '6.1.0':{t:'Lumora 6.1'")

rep("APP_VERSION='6.1.0'","APP_VERSION='6.2.0'")
N62=["Automations can now start every so often (every 15 minutes, every hour…), when the alarm goes off, and when sleep mode starts or finishes.","New steps: start sleep mode, pause, play or skip the music, and arm the alarm. Automations can arm the alarm but never switch it off.","New conditions: only on certain days, only if a light is on (or all are off), and only if the alarm is armed or off.","Wait between runs: set a rest period so a busy trigger, like motion, can’t run an automation again and again.","A Duplicate button on every automation makes a switched-off copy to tweak, and messages can include {light}, {time} and {rule}.","Seven new ideas in the Automations page, including Alarm sounds: tell me, Arm the alarm at bedtime and Stretch break."]
rep("'6.1.1':{t:'Lumora 6.1.1'","'6.2.0':{t:'Lumora 6.2',items:"+_j.dumps(N62)+"},\n  '6.1.1':{t:'Lumora 6.1.1'")
rep("APP_VERSION='6.2.0'","APP_VERSION='6.2.1'")
N621=["New Full screen button next to Search. While in full screen, an Exit full screen button stays at the top of the screen (it dims when you stop moving the mouse and comes back when you move it). It also works when you pressed F11 or are using the Windows app."]
rep("'6.2.0':{t:'Lumora 6.2'","'6.2.1':{t:'Lumora 6.2.1',items:"+_j.dumps(N621)+"},\n  '6.2.0':{t:'Lumora 6.2'")
rep("APP_VERSION='6.2.1'","APP_VERSION='6.2.2'")
N622=["The left side bar is gone, so the pages use the full width. A red problem still beeps for 5 seconds if you left that on in Settings, Alerts and sound."]
rep("'6.2.1':{t:'Lumora 6.2.1'","'6.2.2':{t:'Lumora 6.2.2',items:"+_j.dumps(N622)+"},\n  '6.2.1':{t:'Lumora 6.2.1'")
rep("APP_VERSION='6.2.2'","APP_VERSION='7.0.0'")
N700=["Lumora 7.0 is a full visual rebuild. Every colour, shape, font and layout was redrawn from scratch, so nothing looks like 6.x.","A new top bar replaces the old tab bar and side bar, with Search, Full screen, Notifications and Today on the right.","Six new looks: Nocturne, Daylight, Ember, Lagoon, Porcelain and Mono. Pick one in Settings.","New fonts: Familjen Grotesk and Atkinson Hyperlegible (they load from the internet; a system font shows if you are offline).","Every page was redrawn: Devices, More, Automations, Activity, Clock, Sky, Money, Apps and Settings.","All your lights, rooms, automations, security, music, sleep and settings carry over unchanged."]
rep("'6.2.2':{t:'Lumora 6.2.2'","'7.0.0':{t:'Lumora 7.0',items:"+_j.dumps(N700)+"},\n  '6.2.2':{t:'Lumora 6.2.2'")
rep("APP_VERSION='7.0.0'","APP_VERSION='8.0.0'")
N800=["Lumora 8.0: a new midnight look with soft glass cards and a glowing violet accent.","A floating dock replaces the top tabs. Glossy app icons stand on a glass shelf, the page you are on lifts up with a label, and a dot shows where you are.","On phones the dock shrinks to fit all nine pages on one row.","The top bar is now just the logo and your Search, Full screen, Notifications and Today buttons.","New font: Poppins (loads from the internet; a system font shows when you are offline).","The Now area at the top of Devices is a single glowing card. Your lights, automations, security, music and settings are unchanged."]
rep("'7.0.0':{t:'Lumora 7.0'","'8.0.0':{t:'Lumora 8.0',items:"+_j.dumps(N800)+"},\n  '7.0.0':{t:'Lumora 7.0'")
rep("APP_VERSION='8.0.0'","APP_VERSION='8.0.1'")
N801=["Automation cards no longer squeeze their text into a thin column on phones. The switch and buttons now wrap onto their own line."]
rep("'8.0.0':{t:'Lumora 8.0'","'8.0.1':{t:'Lumora 8.0.1',items:"+_j.dumps(N801)+"},\n  '8.0.0':{t:'Lumora 8.0'")
rep("APP_VERSION='8.0.1'","APP_VERSION='8.1.0'")
N810=["The page no longer scrolls. Lumora fills the screen, and the dock sits in its own band at the bottom, so it never covers anything.","Devices, Automations, Apps, More and Money are laid out side by side so they fit on one screen.","If a panel has more in it than fits (a long list of lights, say), only that panel scrolls.","The weather moved up next to the logo.","On phones the page still scrolls inside the frame, but the dock stays clear of it.","The Exit full screen button is styled again (it had lost its look since 7.0)."]
rep("'8.0.1':{t:'Lumora 8.0.1'","'8.1.0':{t:'Lumora 8.1',items:"+_j.dumps(N810)+"},\n  '8.0.1':{t:'Lumora 8.0.1'")
rep("APP_VERSION='8.1.0'","APP_VERSION='8.1.1'")
N811=["The weather, warnings and school-status chips in the top bar fit on one tidy line instead of being cut off, and the school icon draws properly.","The Exit full screen button now sits under the top-right buttons so it never covers the weather."]
rep("'8.1.0':{t:'Lumora 8.1'","'8.1.1':{t:'Lumora 8.1.1',items:"+_j.dumps(N811)+"},\n  '8.1.0':{t:'Lumora 8.1'")
rep("APP_VERSION='8.1.1'","APP_VERSION='8.2.0'")
N820=["Cameras are removed. The Cameras section, the Cameras tile and camera warnings are gone from Devices, and nothing in Lumora asks for a camera any more.","Top-bar chips (weather, warnings, school status) fit on one tidy line, and the school icon draws properly.","The Exit full screen button sits under the top-right buttons so it never covers the weather.","Fixed a few places where text was cut off: the Overview tiles, room cards and the last dock label on phones."]
rep("'8.1.0':{t:'Lumora 8.1'","'8.2.0':{t:'Lumora 8.2',items:"+_j.dumps(N820)+"},\n  '8.1.0':{t:'Lumora 8.1'")
rep("APP_VERSION='8.2.0'","APP_VERSION='8.2.1'")
N821=["Fixed buttons that went blank in the light looks (Start, Add expense, I'm home and others).","The school-closure chip shows a small icon instead of a big black shape.","The scene buttons wrap instead of being cut off on smaller screens.","The sunrise and sunset times, the lights ring and the Devices columns line up properly."]
rep("'8.2.0':{t:'Lumora 8.2'","'8.2.1':{t:'Lumora 8.2.1',items:"+_j.dumps(N821)+"},\n  '8.2.0':{t:'Lumora 8.2'")
rep("APP_VERSION='8.2.1'","APP_VERSION='8.2.2'")
N822=["The scene buttons, All lights off, I'm home / I'm away and Scan for devices are now the same height and sit in line with each other."]
rep("'8.2.1':{t:'Lumora 8.2.1'","'8.2.2':{t:'Lumora 8.2.2',items:"+_j.dumps(N822)+"},\n  '8.2.1':{t:'Lumora 8.2.1'")

N823=["Removed the round lights-on counter from the top of Devices. The Lights on tile already shows the same number.","The start-up screen no longer mentions cameras.","The dock icon you click no longer grows a dark block underneath it.","Fixed the dark square that flashed over a dock icon while you held the click."]
rep("APP_VERSION='8.2.2'","APP_VERSION='8.2.3'")
rep("'8.2.2':{t:'Lumora 8.2.2'","'8.2.3':{t:'Lumora 8.2.3',items:"+_j.dumps(N823)+"},\n  '8.2.2':{t:'Lumora 8.2.2'")

N830=["The Add your own link form in Apps has proper spacing.","Camera leftovers are gone: no camera brands in Apps, no camera-motion triggers or camera ideas in Automations, and old camera-motion automations are cleared.","The Days buttons in the automation builder now sit in one even row.","The weather chip no longer has an empty gap when weather is unavailable.","The current dock icon now glows in its own colour.","Cards for rooms, automations and ideas lift slightly when you point at them."]
rep("APP_VERSION='8.2.3'","APP_VERSION='8.3.0'")
rep("'8.2.3':{t:'Lumora 8.2.3'","'8.3.0':{t:'Lumora 8.3',items:"+_j.dumps(N830)+"},\n  '8.2.3':{t:'Lumora 8.2.3'")

N831=["The Update available message now floats just under the top bar, with its own frosted card, so nothing can cut it off.","The weather, warning and school chips in the top bar are frosted glass again.","A faint shadow from the hidden offline bar no longer shows at the top of the screen.","The Lumora start-up screen has more room around the logo and the loading bar.","The Made by Claude AI screen now plays every time Lumora opens, not just the first time in a tab, and both start-up screens match the new midnight look."]
rep("APP_VERSION='8.3.0'","APP_VERSION='8.3.1'")
rep("'8.3.0':{t:'Lumora 8.3'","'8.3.1':{t:'Lumora 8.3.1',items:"+_j.dumps(N831)+"},\n  '8.3.0':{t:'Lumora 8.3'")

N840=["YouTube alerts: when Autoauctionrebuilds or conflictnerd upload a video, a message pops up in the bottom-left corner, beeps twice once, and stays there until you press ✕.","Add or remove channels, turn the beep off, send a test message or check now in Settings under Alerts and sound.","Needs the Lumora server (the Home Assistant add-on) to read YouTube. The preview can only show the test message.","The update reload countdown is now one ring with the seconds inside the update message, which sits in the bottom-right corner. The duplicate countdown pop-up at the top is gone."]
rep("APP_VERSION='8.3.1'","APP_VERSION='8.4.0'")
rep("'8.3.1':{t:'Lumora 8.3.1'","'8.4.0':{t:'Lumora 8.4',items:"+_j.dumps(N840)+"},\n  '8.3.1':{t:'Lumora 8.3.1'")

N850=["Five new dark backgrounds in Settings, Home and look, Background: Carbon fibre, Black marble, Deep sea rays, Galaxy swirl and Moon ripples.","Fixed: the Background setting had no visible effect since 8.0, because a solid fill covered it. Every background shows again.","Christmas: switches on by itself at midnight on December 1 (and stays on to January 5). If you turn it off, it only stays off for that season and comes back next December 1."]
rep("APP_VERSION='8.4.0'","APP_VERSION='8.5.0'")
rep("'8.4.0':{t:'Lumora 8.4'","'8.5.0':{t:'Lumora 8.5',items:"+_j.dumps(N850)+"},\n  '8.4.0':{t:'Lumora 8.4'")

N851=["City at night is redone: a starry sky with a moon, a glowing horizon, three layers of buildings with small warm and cool windows, and blinking red tower lights."]
rep("APP_VERSION='8.5.0'","APP_VERSION='8.5.1'")
rep("'8.5.0':{t:'Lumora 8.5'","'8.5.1':{t:'Lumora 8.5.1',items:"+_j.dumps(N851)+"},\n  '8.5.0':{t:'Lumora 8.5'")

N860=["Every older background has been redrawn. Still ones: richer Soft glow, a faded Dots grid, flowing Contours, a low-poly Triangles that follows your accent colour, a lit Honeycomb, a glowing Circuit board with moving pulses, a finer Blueprint, real Film grain, layered night Mountains with a moon, a sunset with a sun and hills, softer Stripes and Checkerboard.",
"Moving ones: Aurora now has stars and soft curtains, Stars twinkle and shoot, Ocean is a moonlit sea, Synthwave has a striped sun and a glowing grid, Spotlight has real beams, Prism turns slowly, Lava lamp and Plasma are fuller, Bokeh is rim-lit, Fog drifts in layers, Nebula has stars.",
"Snow now has depth and wind, Rain has splashes and an occasional flash, Fireflies, Embers, Digital rain, Bubbles and Star warp all glow and look brighter."]
rep("APP_VERSION='8.5.1'","APP_VERSION='8.6.0'")
rep("'8.5.1':{t:'Lumora 8.5.1'","'8.6.0':{t:'Lumora 8.6',items:"+_j.dumps(N860)+"},\n  '8.5.1':{t:'Lumora 8.5.1'")

N900=["Lumora is now Kindlewick. The name shows everywhere you see it: the splash, the browser tab, the install name, alerts and help text. Your data, sign-ins and the Home Assistant add-on stay exactly as they were.",
"There is a new logo: a flame on a small stand, and on the splash and sign-in it lights up and flickers softly. It stays still if you turn motion off.",
"Fixes: Automation switches now show their on/off state correctly the moment the page opens, and the older backgrounds got a full redraw polish pass.",
"Your Home Assistant scenes still start with Lumora, because that is how Home Assistant names them. The Google Home and Alexa help text keeps those names so the phrases still work."]
rep("APP_VERSION='8.6.0'","APP_VERSION='9.0.0'")
rep("'8.6.0':{t:'Lumora 8.6'","'9.0.0':{t:'Kindlewick 9.0',items:"+_j.dumps(N900)+"},\n  '8.6.0':{t:'Lumora 8.6'")

N910=["New: What to wear. The weather chip at the top now says what to put on, and the Sky page has a What to wear card with the full list. It uses how cold it feels, wind, rain or snow and how much the day warms up or cools down.",
"Fixed: the sun arc on the Sky page was drawing as a solid black shape since 7.0. It is a dotted arc with a sun dot again."]
rep("APP_VERSION='9.0.0'","APP_VERSION='9.1.0'")
rep("'9.0.0':{t:'Kindlewick 9.0'","'9.1.0':{t:'What to wear',items:"+_j.dumps(N910)+"},\n  '9.0.0':{t:'Kindlewick 9.0'")
N911=["What to wear now speaks Canadian: toque, mitts, winter boots. A few settings labels now use Canadian spelling too (colour, favourites)."]
rep("APP_VERSION='9.1.0'","APP_VERSION='9.1.1'")
rep("'9.1.0':{t:'What to wear'","'9.1.1':{t:'Canadian wording',items:"+_j.dumps(N911)+"},\n  '9.1.0':{t:'What to wear'")

N920=["Each light now has its own on/off switch on the card. The bulb picture is just a picture now, so you can't switch a light by accident.",
"Lights fade on and fade off. Pick how long in Settings, Lights and rooms (Off, 1, 2, 4 or 8 seconds; 4 by default). It needs a bulb that supports fading in Home Assistant, otherwise the light simply switches."]
rep("APP_VERSION='9.1.1'","APP_VERSION='9.2.0'")
rep("'9.1.1':{t:'Canadian wording'","'9.2.0':{t:'Light switches and fading',items:"+_j.dumps(N920)+"},\n  '9.1.1':{t:'Canadian wording'")

N921=["Lights now fade over 4 seconds by default (it was 2). You can still change it in Settings, Lights and rooms."]
rep("APP_VERSION='9.2.0'","APP_VERSION='9.2.1'")
rep("'9.2.0':{t:'Light switches and fading'","'9.2.1':{t:'Longer fade',items:"+_j.dumps(N921)+"},\n  '9.2.0':{t:'Light switches and fading'")

N922=["Fading now works on every bulb. If your bulb can fade itself, Kindlewick lets it. If it can't (many Home Assistant bulb integrations can't), Kindlewick steps the brightness up or down itself over the time you picked."]
rep("APP_VERSION='9.2.1'","APP_VERSION='9.2.2'")
rep("'9.2.1':{t:'Longer fade'","'9.2.2':{t:'Fade on every bulb',items:"+_j.dumps(N922)+"},\n  '9.2.1':{t:'Longer fade'")

N923=["Fades are smoother on bulbs that can't fade themselves: the brightness now changes up to eight times a second along a curve that looks even to the eye, instead of a few big steps.",
"Fixed: moving a light's slider or picking a colour no longer starts a slow fade. Only switching a light on or off fades."]
rep("APP_VERSION='9.2.2'","APP_VERSION='9.2.3'")
rep("'9.2.2':{t:'Fade on every bulb'","'9.2.3':{t:'Smoother fades',items:"+_j.dumps(N923)+"},\n  '9.2.2':{t:'Fade on every bulb'")

N924=["Fixed: long light names were cut off with dots on the light cards. They now wrap to two lines.",
"Fixed: the demo music artist was renamed by mistake and looked cut off."]
rep("APP_VERSION='9.2.3'","APP_VERSION='9.2.4'")
rep("'9.2.3':{t:'Smoother fades'","'9.2.4':{t:'Bug fixes',items:"+_j.dumps(N924)+"},\n  '9.2.3':{t:'Smoother fades'")

N925=["Fixed: fading a light on or off could change its colour. Kindlewick now remembers each light's colour and sends it with every fade step, so the colour stays put."]
rep("APP_VERSION='9.2.4'","APP_VERSION='9.2.5'")
rep("'9.2.4':{t:'Bug fixes'","'9.2.5':{t:'Fade keeps your colour',items:"+_j.dumps(N925)+"},\n  '9.2.4':{t:'Bug fixes'")

N930=["Light groups. Every light card has a Group button. Tap it, choose Add, type a name, and Save. Groups you make show up in a row above the lights: tap one to turn all its lights on, and tap it again when they are all on to turn them off. A light can be in more than one group.",
"The room buttons (Turn all on and off) now fade too, and they act on all the lights at once.",
"Fades are smoother again: more steps a second, on a curve that looks even, and each step asks the bulb to ease into it."]
rep("APP_VERSION='9.2.5'","APP_VERSION='9.3.0'")
rep("'9.2.5':{t:'Fade keeps your colour'","'9.3.0':{t:'Light groups',items:"+_j.dumps(N930)+"},\n  '9.2.5':{t:'Fade keeps your colour'")
N100=["A fresh, warmer look all through the app: new colours for every design, rounded Fraunces headings with Nunito text, softer shapes, a gentle glow under the dock and a little flame beside each page title.",
"A brand new set of icons, including the ones in the dock.",
"Little illustrations now sit in empty spots (no groups, no timers, no bills and so on) instead of plain grey text.",
"Friendlier wording in many places. Automations are now called routines, and Find new devices replaces Scan for devices.",
"Devices page: your greeting comes first, then the numbers, then notifications. Doubled-up bits (the Mode tile, the day counter and a second lights-on count) are gone.",
"The weather card is bigger and warmer, with the temperature next to the icon and a warmer sun arc.",
"What to wear now shows on the Devices greeting card too, with Canadian wording (toque, mitts, rubber boots, long underwear).",
"Fixed: opening the bell and tapping How to fix or Hide tips no longer closes the list."]
rep("APP_VERSION='9.3.0'","APP_VERSION='10.0.0'")
rep("'9.3.0':{t:'Light groups'","'10.0.0':{t:'Hearth',items:"+_j.dumps(N100)+"},\n  '9.3.0':{t:'Light groups'")
N1001=["Fixed a stray “Transition was skipped” message that could show up under Problems when you switched pages quickly.",
"When a background step fails, Settings, Health now shows where it happened, so odd errors can be tracked down."]
rep("APP_VERSION='10.0.0'","APP_VERSION='10.0.1'")
rep("'10.0.0':{t:'Hearth'","'10.0.1':{t:'Small fixes',items:"+_j.dumps(N1001)+"},\n  '10.0.0':{t:'Hearth'")
N1002=["YouTube alerts now skip Shorts and anything 6 minutes or shorter. You only get a message for videos longer than 6 minutes."]
rep("APP_VERSION='10.0.1'","APP_VERSION='10.0.2'")
rep("'10.0.1':{t:'Small fixes'","'10.0.2':{t:'Longer videos only',items:"+_j.dumps(N1002)+"},\n  '10.0.1':{t:'Small fixes'")
N1003=["Turning lights back on from Alexa (or a wall switch) after a fade-off no longer leaves them at about 5 percent. Kindlewick puts them back to where they were.",
"Rooms and groups have a timer dropdown (No timer, 5, 10, 15, 30 minutes or 1 hour). Turn a room or group on and it switches itself off when the time is up.",
"Fixed the “Cannot read properties of null” problem that showed up after tapping a group button."]
rep("APP_VERSION='10.0.2'","APP_VERSION='10.0.3'")
rep("'10.0.2':{t:'Longer videos only'","'10.0.3':{t:'Timers and Alexa fix',items:"+_j.dumps(N1003)+"},\n  '10.0.2':{t:'Longer videos only'")
N1010=["Light effects. Every light has an Effects button. Pick Candle, Fireplace, Breathe, Sunset, Ocean, Aurora, Twinkle, Rainbow or Party, or one of the Christmas ones: Christmas, Candy cane and Snowy night.",
"Make your own: choose up to four colours and a style (fade, jump, twinkle or breathe). You can set the speed and brightness for any effect.",
"Effects keep running on the server, even with this page closed. Turning the light on or off, or moving its slider, ends the effect.",
"Effects change colour gently and never flash quickly."]
rep("APP_VERSION='10.0.3'","APP_VERSION='10.1.0'")
rep("'10.0.3':{t:'Timers and Alexa fix'","'10.1.0':{t:'Light effects',items:"+_j.dumps(N1010)+"},\n  '10.0.3':{t:'Timers and Alexa fix'")
N1011=["The Effects button now sits right beside the Group button on each light."]
rep("APP_VERSION='10.1.0'","APP_VERSION='10.1.1'")
rep("'10.1.0':{t:'Light effects'","'10.1.1':{t:'Effects button',items:"+_j.dumps(N1011)+"},\n  '10.1.0':{t:'Light effects'")
N1020=["Light effects are much smoother. Colours and brightness now glide a little at a time, about five times a second, instead of jumping from one to the next.",
"Candle and Fireplace flicker more softly, and Breathe is slower and gentler.",
"New start-up sound: a short music-box run with a few fireside crackles. In Settings, under Pop-ups and sound, you can play it or switch back to the old Soft swell."]
rep("APP_VERSION='10.1.1'","APP_VERSION='10.2.0'")
rep("'10.1.1':{t:'Effects button'","'10.2.0':{t:'Smoother effects',items:"+_j.dumps(N1020)+"},\n  '10.1.1':{t:'Effects button'")
N1021=["The start-up sound is quieter."]
rep("APP_VERSION='10.2.0'","APP_VERSION='10.2.1'")
rep("'10.2.0':{t:'Smoother effects'","'10.2.1':{t:'Quieter start-up',items:"+_j.dumps(N1021)+"},\n  '10.2.0':{t:'Smoother effects'")
N1030=["New Screen resolution setting (Settings): Automatic, 1080p, 1440p, 4K or 8K. It scales the whole app so it fills big screens instead of sitting small in the middle. Automatic picks a size from your screen.",
"Effects now remember how the light looked before. Turn a light off while an effect is running and it comes back on in its normal colour and brightness, not the effect's. The same goes for stopping the effect.",
"You can now see the timer. Lights show “Off in 8 min” while an auto-off timer runs, and group buttons show the time left too.",
"A new Christmas look: a pine garland with bows and twinkling lights across the top, softer falling snow, a Santa hat on the logo, and “Merry Christmas” on the big days.",
"Pop-up messages are easier to read, with a calmer card that matches the rest of the app."]
rep("APP_VERSION='10.2.1'","APP_VERSION='10.3.0'")
rep("'10.2.1':{t:'Quieter start-up'","'10.3.0':{t:'Back to normal, and a new Christmas',items:"+_j.dumps(N1030)+"},\n  '10.2.1':{t:'Quieter start-up'")
