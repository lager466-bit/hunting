// Sam's Ultimate Hunting App: the question box in the Help tab.
// It runs on the phone. It matches what you type to the answers below, so it needs no signal and no account, and nothing you type is sent anywhere.
// To change an answer, edit its text: Q is the question shown, K is the ways people ask it (commas between), A is the answer.
(() => {
'use strict';
const EN = `@start | tab:help#.guide | install,gps,wpadd,offline
Q: How do I get started?
K: getting started, new here, first time, where do i start, how does this app work, what does this app do, how to use the app, beginner, basics, features, what can it do, overview, teach me, tutorial, explain the app, instructions, show me how to use it, show me how, help me use this, how do i use this, i dont understand this app, confused, lost with this app, i am lost with this, too complicated, hard to use, dont get it, help, guide, manual, how to use, walk me through, explain everything, new user, learn, where do i begin, set it up, setup, quick start, tips, show me around, not good with technology, just got the app
A: Here's the quick way in:
1. Put the app on your Home Screen, and always open it from that icon.
2. Tap **Start GPS & compass** and allow location and motion. You're the orange arrow.
3. Save your hunting area under **Layers › Offline maps** so it works with no signal.
4. Mark your truck and stands with the pin button on the right.

Ask me about any part, or watch the Full Guide video below.

@install | tab:help#.inst[open],.inst | fbopen,update,friends
Q: How do I put the app on my Home Screen?
K: install, download the app, add to home screen, home screen icon, put it on my phone, get the app, shortcut, save app to phone, samsung install, android install, iphone install, set up on phone, get this on my phone, put it on my moms phone, add it to my phone, install on android, pixel, motorola, icon on my screen, bookmark, how to download, put on homescreen, set up my dads phone, wheres the icon, turn it into an app
A: %INSTALL%

@fbopen | tab:help#.inst[open],.inst | install,lost
Q: I opened the link in Facebook or Messenger
K: facebook browser, messenger link, opened from facebook, inside facebook, fb link, instagram link, link opens in facebook, link wont open, clicked the link on facebook, link from messenger, opens in facebook browser, came from a facebook post, tapped the link in messenger
A: Facebook opens links in its own little browser, where GPS and saving don't work well.
1. Tap **•••** at the top right.
2. Choose **Open in Safari** on iPhone, or **Open in Chrome** / **Open in external browser** on Android.
3. Then add the app to your Home Screen from there.

@cost | tab:more#acCode,h2 | codeenter,codebad,newphone
Q: Is the app free?
K: free, cost, price, how much, pay, buy, subscription, trial, 7 days, seven days, trial over, days left, expire, expired, how long is it free, purchase, money, need a code, get an access code, where do i get a code, monthly fee, yearly fee, is there a fee, what happens after the trial, what happens after 7 days, does it cost money, is it free forever, charge, charges, credit card, trial says, trial ended, week is up, ran out, 25 dollars, worth it, need to pay
A: %TRIAL%The app is free for 7 days with every feature open. After that you need an access code: message Sam on FB to get one.

Your waypoints and tracks stay on your phone either way.

@codeenter | tab:more#acCode,h2 | codebad,cost,newphone
Q: Where do I enter my access code?
K: enter code, put in code, type my code, use access code, unlock, activate, redeem code, got a code from sam, where does the code go, i have a code, code, sam texted me a code, sam gave me a code, got my code, put the code in, code box, where to type the code, how do i unlock it, unlock the app, register, app wont let me in, let me in
A: %TRIAL%Open **More**. The code box is at the top: type it in and tap **Unlock**. If your 7 days are already up, the box is on the screen that opens with the app.

It unlocks the app for good on that phone.

@codebad | tab:more#acCode,h2 | codeenter,cost
Q: My access code doesn't work
K: code doesnt work, invalid code, code rejected, code wont work, wrong code, code not accepted, locked out, says code doesn't work, asking for code again, lost my code, forgot my code, code is no good, wont take my code, wont accept my code, bad code, says wrong code, code expired, code stopped working, it wants a code again
A: Codes have 8 letters and numbers, like ABCD-2345.
- Check for mixed-up characters and extra spaces.
- Open the app from its Home Screen icon. A code entered in Safari doesn't unlock the icon, because the phone keeps the two apart.

Still stuck? Message Sam on FB.

@gps | map:#gpsChip | accuracy,arrow,autogps
Q: My GPS isn't working
K: gps not working, gps wont come on, gps wont start, doesnt know where i am, no gps, gps off, turn on gps, start gps, cant find me, location blocked, location not working, wont find my location, finding gps, no fix, where am i, location services, allow location, permission, not showing where i am, no arrow, blue dot, my position, wrong location, it doesnt know where i am, my spot is wrong, know where i am, knows where i am, gps, cant see my location, app cant see me, not finding me, shows me in the wrong place, gps signal lost, no gps signal, says gps off, searching for gps, location turned off, gps stuck, dot wont show up, lost gps, find my location, wheres my dot, im not on the map
A: %GPS%1. Tap the GPS chip at the top left, or the arrow button on the right, and allow location.
2. If it's blocked on iPhone: **Settings › Privacy & Security › Location Services › Safari Websites**, and choose **While Using the App**. On Android: **Chrome › ⋮ › Settings › Site settings › Location**.
3. Get out in the open for a minute. The first fix takes longer under trees or indoors.

GPS works with no cell signal.

@accuracy | map:#gpsChip | gps,cross
Q: How accurate is the GPS?
K: accuracy, accurate, how close, green dot, yellow dot, red dot, dot colour, gps colour, plus minus number, off by, jumping around, drifting, weak gps, gps chip, plus minus, off by how many feet, how exact, precise, within how many metres, dot is red, red gps, yellow gps, location jumps, jumps all over, bad gps
A: %GPS%The chip at the top left tells you: **green** is within 10 m, **yellow** within 30 m, and **red** is a weak signal.

In the woods expect about 5 to 10 m. Hold still in the most open spot you can find and it settles down.

@arrow | tab:more#offSl | gps,follow,north
Q: The compass or arrow points the wrong way
K: compass wrong, compass off, arrow wrong way, arrow points wrong, calibrate compass, recalibrate, fine tune compass, magnetic north, true north, declination, facing wrong direction, compass not working, turn on compass, arrow doesnt turn, heading wrong, arrow points behind me, arrow is backwards, compass, arrow, north is wrong, compass says wrong direction, compass is messed up, direction is backwards, which way am i facing, compass is out, degrees off, fix my compass, arrow spins, compass spinning, compass jumping
A: 1. Wave the phone in a figure-8 a few times, away from your truck, rifle and any magnet in the phone case.
2. If you see **Tap to turn on the compass** at the top, tap it and allow it.
3. Still off? Line up with a straight road, open **More**, and nudge **Fine-tune compass** until the arrow matches.

Leave it on **True north (matches map)** so it agrees with the map.

@follow | map:#locBtn | north,zoom,gps
Q: How do I centre the map on me?
K: centre on me, center map, follow me, go back to my location, find me on the map, find myself, recenter, compass mode, map turns with me, map turn as i turn, heading up, map moves by itself, stop following, map keeps moving back, make the map turn when i turn, map turns when i turn, center on my position, centre on my position, center on my location, centre, center, stay on me, map to stay on me, keep the map on me, map stay with me while i walk, go to where i am, jump to my location, show where i am, take me back to where i am, lock on to me, map keeps jumping back to me, i cant scroll the map
A: Tap the **arrow button** on the right.
- **One tap** keeps the map centred on you.
- **Tap again** for compass mode, where the map turns as you turn.

To stop it following, drag the map with one finger.

@north | map:#compass | zoom,follow,tilt
Q: How do I put north back at the top?
K: north up, reset map, map is sideways, map upside down, map crooked, straighten map, flat map, map rotated, map turned, flatten, back to normal, turn map back, twisted around, map got twisted, all turned around, spun around, map is tilted, map is on an angle, map sideways, face north, turn it right side up, straighten it out, map is slanted, get the map straight
A: Tap the **compass** at the top right. The map goes back to flat with north at the top.

@zoom | | north,tilt,follow
Q: How do I zoom, turn and tilt the map?
K: zoom in, zoom out, rotate map, turn the map, spin map, pinch, two fingers, gestures, move the map, map controls, map buttons, what do the buttons do, map, get closer, closer look, zoom in more, zoom out more, bigger, make the map bigger, scroll the map, spin it around, buttons on the side, whats that button, moving around the map, touch controls
A: Use two fingers on the map:
- **Pinch** to zoom
- **Twist** to turn it
- **Slide both up or down** to tilt it

The compass at the top right puts it back to flat with north up.

@tilt | map:#tiltBtn | threed,north,zoom
Q: How do I tilt the map to ground level?
K: tilt, tilting, ground level, horizon, see the sky, look across, low angle, wont tilt, cant tilt, bird eye, angle the map, look at the hill from the side, side view, stand on the ground view, view from the ground, eye level, look up the valley, lay the map down, lean the map
A: 1. Tap **3D** so the hills stand up.
2. Put two fingers side by side on the map, level and about an inch apart.
3. Slide both straight **up**. Slide down to flatten it.

If it zooms or spins instead, your fingers moved apart or twisted. Tap the compass to get back to flat.

@threed | map:#tiltBtn | tilt,contours,laser
Q: How do I turn on 3D?
K: 3d, three d, 3-d, hills, terrain, see hills, see the ridges, elevation view, mountains, turn off 3d, landscape, hill view, make hills show up, pop up hills, 3d wont work, flat view, stop 3d, view in 3 dimensions, valleys, how do the hills look
A: Tap the **3D** button on the right. The hills, ridges and draws stand up. Tap it again to go back to flat.

@cross | map:#crossInfo | coordfmt,crosshide,measure
Q: What's the crosshair in the middle?
K: crosshair, plus sign, cross in middle, target in centre, numbers at top, readout, elevation of a spot, how high is, altitude, height of ground, distance to a spot, how far is that, how far away, range to, numbers under the gps, numbers at the top left, what are those numbers, how high is this ridge, how tall is that hill, height above sea level, how far to that, how far away is that ridge, distance from me, whats the x in the middle, little cross, bearing to a spot
A: The crosshair marks the middle of the map. The line of numbers at the top left tells you about that spot: its coordinates, how far and which way it is from you, and its elevation.

Slide the map to put the crosshair on anything you want to check.

@crosshide | tab:more#crossOn | cross,coordfmt
Q: How do I hide the crosshair?
K: hide crosshair, turn off crosshair, remove cross, get rid of the cross, get rid of numbers at top, bring back crosshair, crosshair missing, take the cross off, numbers in the corner go away, crosshair in the way
A: Open **More** and turn off **Show crosshair & readout**. Turn it back on the same way.

@coordfmt | map:#crossInfo | goto,mycoords,units
Q: How do I change how coordinates look?
K: coordinate format, dms, ddm, utm, mgrs, decimal degrees, degrees minutes seconds, change coordinates, grid reference, lat long format, different coordinate format, degrees and minutes, change the numbers, military grid, decimal
A: Tap the line of numbers at the top left. Each tap switches between decimal, DMS, DDM, UTM and MGRS. You can also pick one under **More › Coordinates**.

@mycoords | tab:more#cpMe | wpshare,coordfmt,sos
Q: How do I get my own coordinates?
K: my coordinates, my gps coordinates, copy my location, what are my coordinates, copy coordinates, send my location, text my location, give someone my location, latitude longitude, lat long, coordinates of where im standing, coordinates for 911, tell someone where i am, send dad where i am, where im sitting, send where im sitting, exact location, my lat and long, read my coordinates, gps numbers for where i am
A: Open **More** and look under **Coordinates**. Tap **Copy** beside **Me**, then paste it in a text.

For any other spot, press and hold on the map and tap **Copy coordinates**. In an emergency, use the red **SOS** button.

@press | | wpadd,owner,navto
Q: What does press and hold do?
K: press and hold, long press, hold finger, hold down, tap and hold, menu on map, right click, hold on the map, press on the map, keep my finger on the map, menu pops up, this spot menu
A: Hold your finger on any spot on the map and a menu opens for that spot:
- **Drop waypoint** or **Go here**
- **Whose land is this?**
- **Copy coordinates**
- **Find the best stand near here**
- **Log a sighting here**
- **Google Earth**

@wpadd | map:#markBtn | wpedit,wptypes,navto
Q: How do I mark a waypoint?
K: add waypoint, drop pin, drop a pin, save a spot, mark a spot, mark my stand, mark tree stand, new waypoint, create waypoint, save location, mark where i am, put a pin, add marker, save my stand, mark a rub, mark a scrape, mark somewhere else, add stand, add a camera, mark my truck, mark truck, waypoint, pin, mark, save where i saw, save this place, remember this spot, mark where i saw a buck, put a marker, log a location, tag a spot, plot a point, mark my blind, add my blind, put my stand on the map, save a rub, save a scrape, mark a trail, mark a trail camera, drop a marker, add a pin somewhere else, mark bedding area, how do i pin
A: **Where you're standing:** tap the pin button on the right.

**Anywhere else:** press and hold on the map, then tap **Drop waypoint**.

Pick what it is, give it a name, and tap **Save**.

@wptypes | map:#markBtn | wpadd,wpedit
Q: What kinds of waypoints are there?
K: waypoint types, icons, symbols, emojis, waypoint icon, kinds of pins, bait pin, camera pin, food plot, what icons can i use, different icons, kinds of markers, list of icons, scrape icon, bedding icon, water icon
A: Tree stand, ground blind, deer seen, rub, scrape, bedding, game trail, trail cam, bait, food plot, water, blood trail, harvest, truck, camp, hazard and a plain pin.

Stands and blinds get extra tools for good winds. Marking your **Truck** gives you a button that guides you back to it.

@wpedit | tab:marks | wpdel,wpmove,winds
Q: How do I rename or change a waypoint?
K: edit waypoint, rename waypoint, change waypoint name, change icon, change type, add notes, waypoint notes, change stand name, edit pin, edit my stand, put a note on a stand, write a note on a pin, add a note, put a note with my pin, add a note to a stand, comment on a waypoint, write something on a pin, fix the name, change what its called, change the label, wrong icon, details on a pin, change a pin
A: 1. Tap the waypoint on the map, or in **Marks**.
2. Tap **Edit**.
3. Change the name, type or notes, and tap **Save**.

@wpmove | tab:marks | wpedit,wpdel
Q: How do I move a waypoint?
K: move waypoint, move pin, move my stand, waypoint in wrong spot, wrong place, relocate, drag pin, adjust waypoint position, moved my stand, blind is in the wrong place, stand is off a bit, put it in the right spot, shift a pin, pin is off, pin is in the wrong spot, nudge a waypoint
A: 1. Slide the map so the crosshair is on the right spot.
2. Tap the waypoint, then tap **Move to crosshair**.

If it's too far away to see both, open it from **Marks** instead.

@wpdel | tab:marks | wpedit,wpmove,delall
Q: How do I delete a waypoint?
K: delete waypoint, remove waypoint, erase pin, delete pin, get rid of a waypoint, delete a mark, delete stand, remove stand, clear waypoints, get rid of old stands, get rid of a pin, take a pin off the map, old waypoints, dont need that pin, remove a camera, clean up my pins, delete my stand
A: Tap the waypoint on the map, or in **Marks**, then tap **Delete**. It asks you first, because it can't be undone.

@wplist | tab:marks | navto,wpedit,truck
Q: Where are my saved waypoints?
K: list of waypoints, see all my waypoints, find my waypoints, where are my pins, my stands list, saved spots, saved places, look up a stand, my marks, see my stands, where did i put my stand, list of pins, find a pin, all my spots, closest stand, my spots, look at my pins
A: Open **Marks**. Your waypoints are listed nearest first, with the distance and direction to each one. Tap one to open it, or tap its arrow to be guided there.

@navto | tab:marks | navstop,truck,follow
Q: How do I get directions to a spot?
K: navigate, navigation, go to waypoint, guide me, directions, take me to my stand, find my stand in the dark, walk to, get to my stand, how do i get there, lead me, route to, which way to my stand, which way is my tree stand, walk me to, take me to my blind, take me back to my blind, bring me to, how do i find my stand, walk me to my stand, follow the arrow to, get to my camera, which direction is my stand, go to my stand, get me there, point me to, in the dark
A: 1. Open **Marks** and tap the arrow beside the waypoint. Or press and hold on the map and tap **Go here**.
2. Follow the bar at the top: it shows the distance and how far to turn left or right.

It guides you in a straight line, so watch for water and steep ground. It tells you when you're within about 10 m.

@navstop | map:#navX | navto
Q: How do I stop navigating?
K: stop navigation, end navigation, cancel directions, turn off guide, remove line to waypoint, stop guiding, get rid of the arrow bar, end route, turn off navigation, stop the directions, quit guiding me, shut off the guide bar, bar at the top wont go away, close the directions, get rid of the bar, im there now, stop leading me, line on the map to my stand
A: Tap **End** on the bar at the top of the map.

@truck | tab:marks | navto,sos,wpadd
Q: How do I get back to my truck?
K: back to truck, find my truck, find my way back, get back to my vehicle, where did i park, return to truck, where is my truck, way out, get out of the woods, walk back out, atv, forgot where i parked, mark where i parked, where i parked, turned around in the woods, how do i get out of here, find the road, get back out, way back to the road, where is my four wheeler, get to my quad, side by side, back to camp, head back, lead me out, heading home, walk out
A: Mark it when you park: tap the pin button and pick **Truck**. When you're ready to head out, open **Marks** and tap **Guide me back to the truck**. The SOS screen has the same button.

Didn't mark it? If you recorded a track on the way in, follow that line back.

If you're lost, stop where you are and tap the red **SOS** button.

@trkrec | tab:track#tStart,tStop | trkstop,trkbg,trkview
Q: How do I record a track?
K: record track, start recording, track my walk, record my route, breadcrumb, log my path, tracking, track where i walk, track my hunt, record hunt, save my route, trace my path, pause track, start a track, track, save the way i walked in, save the way in, mark my trail as i walk, draw where i walk, log my hike, draw my route, record my hunt, line behind me, bread crumbs, map my trail, record a trail, record the walk
A: 1. Open **Track** and tap **Start recording**.
2. Tap **Pause** when you stop for a while.
3. Tap **Stop & save** when you're done, and give it a name.

Keep the app open with the screen on while it records.

@trkstop | tab:track#tStop,tStart | trkview,trkdel
Q: How do I stop and save a track?
K: stop recording, stop track, save track, finish track, end recording, discard recording, stop tracking me, done walking, end my track, quit recording, finish recording, keep the track
A: Open **Track** and tap **Stop & save**. Name it and tap **Save**, or tap **Discard track** to throw it away.

@trkbg | tab:track | battery,awake,trkrec
Q: Why did my track stop or have gaps?
K: track stopped, gaps in track, missing part of track, straight line in track, background, phone locked, screen off, locked screen, in my pocket, switch apps, close the app while recording, track didnt record, keeps stopping, run in background, does it record when phone is locked, track is missing pieces, pieces missing, broken track, phone in my pocket, keep tracking in my pocket, track cuts out, track jumps, didnt track me, stops tracking, track has a straight line, keeps running in the background, screen has to stay on, turn off the screen while tracking, recording quit, missed part of my walk, keep the app open, do i need to keep the app open, close the app
A: iPhone pauses web apps when the screen locks or you switch to another app, so the track stops until you come back.

Keep the app open with the screen on. It holds the screen awake for you, so turn the brightness down to save battery.

@trkview | tab:track | trkdel,export,trkrec
Q: How do I see or hide my saved tracks?
K: see saved tracks, view track, show track, hide track, find old tracks, track colour, change track color, rename track, track distance, how far did i walk, turn off track lines, lines on my map, how many miles did i walk, how many km did i walk, how far have i gone, walked today, steps, distance walked, look at an old track, last years track, old routes, line colour, see where i walked, trail i saved, how long was my walk, change a track name, track name
A: Open **Track** and scroll to **Saved tracks**.
- Tap the **eye** to show or hide one on the map.
- Tap the track to see its distance and time, rename it, or change its colour.

@trkdel | tab:track | trkview,delall
Q: How do I delete a track?
K: delete track, remove track, erase track, clear tracks, get rid of a track, old tracks, get rid of old tracks, clean up tracks, track i dont want
A: Open **Track**, tap the track under **Saved tracks**, then tap **Delete**. It can't be undone.

@wind | tab:wind | windat,winds,windfrom
Q: How do I check the wind?
K: wind, wind direction, wind speed, gusts, forecast, weather, temperature, temp, rain, snow, precipitation, humidity, hourly wind, wind tomorrow, wind for tonight, next 24 hours, what is the wind doing, is it windy, gusts for saturday, how windy, is it going to be windy, wind this weekend, snowing, going to rain, cold tomorrow, how cold is it, feels like, wind right now, current wind, whats the weather, weather for the hunt, forecast for tomorrow
A: %WIND%The wind button at the bottom left shows it live. Tap it, or open **Wind**, for gusts, temperature and pressure. Swipe through **Next 24 hours** to plan your sit.

The forecast needs a signal to update. With no signal it shows the last one it got.

@windfrom | tab:wind | wind,winds,thermcol
Q: Which way is the wind arrow pointing?
K: wind arrow, arrow meaning, wind from, blowing from, blowing to, which way is wind blowing, what does nw wind mean, wind in my face, wind at my back, read the wind, is the wind at my back, wind behind me, wind direction confusing, what does sw mean, arrow backwards on wind, wind going to or coming from, letters on the wind, upwind, downwind
A: The arrow points where the wind is **going**. The letters say where it comes **from**: "NW" means it blows from the northwest toward the southeast, and so does your scent.

In compass mode it also tells you if the wind is in your face or at your back.

@windat | tab:wind#wxFrom | wind,winds
Q: How do I check the wind somewhere else?
K: wind at another place, wind at my stand, wind at camp, forecast for another spot, weather at my hunting spot, wind from home, wind where i hunt, different location forecast, wind at the other camp, wind at the farm, wind over there, wind for a different place, wind up north, check another area, wind where my stand is
A: 1. Move the map to that place.
2. Open **Wind** and tap **At map centre**.

Tap **At my GPS** to switch back. For your stands, set their **Good winds** and the Wind tab rates each one for your next hunts.

@windwrong | tab:wind#wxR | wind,windat
Q: The wind looks wrong or old
K: wind wrong, wind is off, wind not right, wind not updating, forecast old, refresh wind, update forecast, wind different from outside, no forecast, wind not loading, wind provider, where does weather come from, windy app, wind hasnt updated, not updated since, wind is out, wind seems off, updated hours ago, forecast says different, wind here is different, more accurate wind, no wind showing, wind blank, how accurate is the wind, where does the wind come from in the app
A: Open **Wind** and tap **Refresh now**. It needs a signal, and it shows when it last updated.

It's a forecast for the area, so hills, trees and draws can turn the wind on the ground. Always check with a puffer bottle or milkweed where you sit.

@therm | tab:therm | thermcol,thermtime,cone
Q: What are thermals?
K: thermals, thermal, air currents, air rising, air falling, rising air, morning thermals, evening thermals, scent going up, scent going downhill, what does the thermals tab do, when do thermals switch, when do thermals rise, when do thermals fall, thermals explained, thermals going down, warm air, cold air sinking, air going uphill, air going downhill, do thermals matter, how accurate are the thermals
A: Thermals are slow air currents on hills. Sun-warmed air climbs the slope through the day. Cool air slides downhill in the evening, overnight and early morning, and takes your scent with it.

Zoom in close and open **Thermals** to see them. They're estimates, so check with a puffer bottle or milkweed.

@thermcol | tab:therm | therm,cone,thermoff
Q: What do the coloured streaks mean?
K: streaks, coloured lines, moving lines, blue streaks, orange streaks, white streaks, purple, yellow streaks, blue glow, orange glow, lines moving on map, what are the colours, color meaning, white lines, animated lines, blue lines moving, purple stuff, what are the moving lines, blue glow in the valley, orange glow on the ridge, blue on the map, squiggly lines meaning, what do the squiggles mean, those little lines, dots moving, lines flowing, whats all the white lines, colours of the thermals, what is the blue stuff, what is the orange stuff
A: - **Orange:** air rising uphill
- **Blue:** cool air sliding downhill; a blue glow is where it pools
- **Purple:** switching between the two
- **White:** wind at ground level
- **Yellow:** your scent, when the map is tilted

@thermtime | tab:therm#thSl | therm,winds,wind
Q: How do I see thermals for later today?
K: thermals tomorrow, thermals at first light, thermals at last light, thermals this evening, thermals in the morning, slide time, forecast time, predict thermals, plan ahead, time slider, thermals later, thermals tonight, thermals at dark, thermals at daylight, what will thermals do, thermals in 3 hours, see ahead, future thermals, when the sun goes down, wind change at dark
A: Open **Thermals** and slide **Forecast time**, up to 24 hours ahead. Put the crosshair on a stand and slide to first light or last light to see how it hunts.

@thermoff | tab:therm#thView | thermcol,slow,cone
Q: How do I turn off the moving streaks?
K: turn off thermals, hide thermals, too much stuff on the map, map is cluttered, too many lines, remove streaks, stop animation, get rid of lines on map, turn off streaks, turn off wind lines, too much on the map, clutter, clean up map, arrows instead, turn off colours, get rid of all the squiggly lines, squiggly lines, squiggles off, lines are distracting, moving stuff off, just want the map, plain map, map is too busy, cant see the map with all the lines, stop the lines, turn off the wind animation, make it simpler
A: Open **Thermals**. Under **On the map**, tap **Off**, or tap **Arrows** for something calmer. With **Animated flow** on, you can turn off just the thermals or just the wind.

@cone | tab:therm#coneOn | therm,winds,thermcol
Q: What's the scent cone?
K: scent cone, scent, smell, where does my scent go, will deer smell me, odour, odor, scent from stand, cone shape, yellow cone, turn off cone, cone from crosshair, wind cone, will my scent blow into, scent blowing to the bedding area, where is my smell blowing, which way is my scent going, wheres my wind going, scent path, yellow triangle, scent direction, will my smell get to them, check my scent at a stand, which way will my scent go
A: It shows where your scent is going, from the wind and thermals together. Open **Thermals** and turn on **Scent cone**.

Choose **Cone from me**, or **Cone from crosshair** to check a stand before you walk in.

@solunar | tab:sun | legal,moon,solchip
Q: What are solunar times?
K: solunar, majors and minors, major, minor, major period, minor period, best time to hunt, when do deer move, deer movement, feeding times, stars, hunting rating, best day, activity, peak time, prime time, when should i hunt, good day to hunt, is tomorrow a good day, is today a good day, when will deer be moving, are deer moving, best hours, when do deer feed, what does 4 stars mean, moon times, score out of 100, does the moon matter, rating for today, best time of day
A: They're times deer may move more, worked out from the moon.
- **Majors** last about 2 hours: moon overhead or underfoot.
- **Minors** last about 1 hour: moonrise and moonset.
- **More stars** is a better day. A star on a period means it lines up with sunrise or sunset.

Open **Solunar** for today and the next 7 days. It's a popular theory, not proven, so weather and the rut count more.

@moon | tab:sun | solunar,legal
Q: Where do I see the moon phase?
K: moon, moon phase, full moon, new moon, moonrise, moonset, next full moon, moon tonight, is the moon full, how much moon, moon up, dark moon, quarter moon, moon rise, moon set
A: Open **Solunar**. The moon phase is at the top. Scroll down for moonrise, moonset and the next full and new moon.

@legal | tab:sun | solunar,regs
Q: What are the legal hunting hours today?
K: legal hours, legal light, shooting light, shooting hours, sunrise, sunset, first light, last light, when can i start hunting, when do i have to stop, half hour before sunrise, dawn, dusk, daylight, sun up, sun down, when does it get dark, what time does it get light, how early can i start, how late can i shoot, how late can i hunt, daybreak, what time is sundown, sundown, sunup, when is it too dark to shoot, when does it get dark tonight, how long till dark, legal time, last legal light, quitting time, start of legal, end of legal, when can i shoot, when can i load my gun, nautical, when does the sun set, when does the sun come up
A: %LEGAL%Open **Solunar** and scroll to **Sun**. It lists first light, **Legal start**, sunrise, sunset and **Legal end** for where you are. Use the arrows to check another day.

Read the note at the bottom for your province, and check your hunting guide when you're cutting it close.

@solchip | tab:sun#solOn | solunar
Q: How do I hide the solunar banner on the map?
K: hide solunar, moon banner, solunar chip, message at top about moon, remove solunar, turn off solunar, popup about minor period, moon thing at the top, minor solunar period, get rid of the major period message, blue banner
A: Open **Solunar**, scroll down, and turn off **Show the current solunar period on the map**.

@offline | tab:layers#offNew | offwhat,offdel,slow
Q: How do I use the app with no signal?
K: offline, offline maps, no signal, no service, no cell service, no reception, without internet, without data, save map, download map, download maps, save area, airplane mode, dead zone, in the woods, out of range, no wifi, use data, download my hunting area, download my area, save my hunting area, remote area, camp has no service, no bars at camp, no bars, zero bars, spotty service, bad reception, cell service is bad, load the map before i go, map ahead of time, get the map before i leave, prepare for a trip, back country, middle of nowhere, use without wifi, keep a map on my phone, how do i get the map at camp, pre download
A: %OFFL%Save your area before you go, while you have a signal:
1. Open **Layers** and tap **Save an area for offline use**.
2. Move the map so the blue box covers your area, then tap **Save this area**.
3. Pick the detail and tap **Download**.
4. Keep the app open until it says it's saved.

@offwhat | tab:layers#offNew | offline,gps
Q: What works without a signal?
K: what works offline, does gps work without service, does it work offline, what still works, features without signal, need internet, need data, does it use data, gps with no bars, will gps work with no service, does gps need cell service, does the map work with no service, will it still work without service, what happens when i lose service, does the wind work without service, do i need service, does it need the internet, does it use my data, how much data does it use, airplane, use up my data, data plan, data usage
A: With your area saved, these all work offline: the satellite map, 3D, contour lines, GPS, compass, waypoints, tracks, thermals, solunar, journal, blood trail and the SOS screen.

These need a signal: a fresh wind forecast, historical photos, and **Whose land is this?**

@offdel | tab:layers#offNew | offline,storage
Q: How do I update or delete an offline map?
K: delete offline map, remove saved area, free up space, update offline map, refresh saved area, download stopped, area didnt finish, saved area incomplete, resume download, offline map size, how big are the offline maps, size of the map, map download failed, download stuck, download froze, get rid of old maps, delete a saved map, old saved maps, remake my saved map, saved area not working
A: Open **Layers** and scroll to **Offline maps**. Under each saved area:
- **Update** refreshes it, or finishes one that stopped.
- **Delete** frees up the space.
- **Show** takes you to it.

@contours | tab:layers#lyCtr | laser,threed,units
Q: How do I turn on contour lines?
K: contour lines, contours, topo lines, elevation lines, topographic, steepness, how steep, bench, saddle, brown lines, funnel, pinch point, benches and saddles, where are the benches, find a saddle, find a bench, steep ground, elevation change, contour, contor, lines for hills, flat spots, how flat is it, pinch points, funnels, contour spacing, how many feet between lines
A: Open **Layers** and turn on **Contour lines**, then zoom in. Lines close together mean steep ground, and far apart means flat.

Look for benches (a flat step on a slope), saddles (a low dip between two high points) and spots where the lines pinch together.

@find | do:find | findread,findbait,findsmell
Q: How do I find the best spot for a stand?
K: stand finder, find a stand, best stand location, where should i put my stand, where should i hunt, where to hunt, stand selector, pick a stand, pick a spot, find good hunting spot, best place to sit, find deer, where are the deer, choose stand, stand location, recommend a spot, which place is best, stand, stands, deer, where should i hang my stand, which spot should i hang, good spot, best spot, tell me where to hunt, tell me where to sit, find me a place, put up a stand, set up a stand, set up a blind, where do deer walk, deer trails, deer routes, travel corridor, ambush, scout, scouting, best tree, recommend, suggest a stand, target button, new stand, hunt a new area, choose a location, whats the best place on this property
A: 1. Open **Marks** and tap **Find a stand spot**.
2. Set the middle of the area, how far to look, where deer come from, and what you hunt with.
3. Tap **Fill in from the last 3 months here** for your usual winds.
4. Tap **Find the best spots**.

Run it with a signal the first time. It's an estimate, so walk it and look for sign.

@findbait | do:find | find,findread
Q: Where should I put my bait?
K: bait, apples, corn, feeder, food plot, where to put bait, add bait, place bait, around my bait, stand near bait, hunting over bait, move my bait, bait spot, bait button missing, moved my apple pile, apple pile, where should the apples go, how far from bait, carrots, pile, mineral, salt lick, distance to bait, corn pile, dump apples, pick a bait site, bait site, baiting
A: **If you can move the bait:** open the stand finder, choose **Anywhere in the area**, and run it. Pick a spot, then tap **Add bait** and it works out where the bait should go.

**If the bait has to stay put:** choose **Around my bait**, and it looks for a stand within range of it.

Check that baiting is allowed where you hunt.

@findread | do:find | find,findblue,findsmell
Q: How do I read the stand finder results?
K: stand finder results, what does 1 2 3 mean, orange glow, percent, good fair risky, rating, stand score, what do the numbers mean, green yellow red winds, backup spot, why here, why did it pick, results mean, understand the finder, why did it pick this spot, what does the score mean, what does 69 percent mean, how good is this spot, good or bad spot, is the score accurate, what does fair mean, what does backup mean, colours under the spot, explain the results, how does it decide, how does the stand finder work, trust the results
A: - **1** is the best spot. **2** and **3** are backups.
- **Good, Fair or Risky** is how many deer should get in without smelling you.
- The **orange glow** shows the easiest routes for deer.
- Under each spot, **green** winds are good, **yellow** is borderline, **red** is wrong. Tap one to see your scent in yellow.

Tap **Why here?** for the reasons, and **Save stand** to keep it.

@findblue | do:find | findread,therm
Q: What's the blue line on the stand finder?
K: blue line, calm button, calm, scent in ravine, brook scent, scent sinks, scent down ravine, blue line on map, ravine, blue line going down the hill, scent going down the creek, creek, scent pooling, brook, no wind day, calm day, still air, cold air carrying my scent
A: It's where your scent sinks in cool, still air at first and last light: down the slope, into the nearest ravine and along the brook. You can have the wind in your face while your scent runs down a ravine to the deer.

Tap **Calm** to see it.

@findsmell | do:find | find,findread
Q: Deer keep smelling me at my stand
K: deer smell me, deer smelled me, busted, deer wind me, getting winded, picked off, deer spook, spooking deer, rule out a spot, bad stand, nose button, dont pick this spot, deer know im there, winding me, buck keeps winding me, deer blowing at me, snorting, deer catch my scent, stop it from picking my old stand, dont pick my old stand, keep getting busted, they always smell me, they smell me every time, deer run off when they smell me, deer stomp, bad spot, burned out stand, tell it not to use a spot, exclude a spot, avoid a spot, ignore a spot, spot didnt work, deer wont come out when im there
A: Tell the stand finder:
1. Save that stand as a waypoint.
2. Open **Find a stand spot** near it.
3. Turn on 👃 beside your stand, and run it.

The app stops picking that spot and learns which winds and thermals gave you away.

@winds | tab:marks | beststand,windfrom,findsmell
Q: How do I set the good winds for a stand?
K: good winds, set wind for stand, stand wind, right wind for my stand, wind planner, stand planner, which winds, stand ring colour, green ring, red ring, yellow ring, circle around stand, west wind is good, tell it a north wind is good, wind settings for a stand, what wind for this stand, colour around my stand, ring on my stand, good wind bad wind, favourite wind, add wind to a stand, my stand is red, my stand is green, stand hunts good in, what winds are best for my stand, best winds for my tree stand
A: 1. Tap a tree stand or ground blind, then tap **Good winds**.
2. Tap every wind it hunts well in: the direction the wind blows **from**.
3. Not sure? Tap where deer come from, then **Pick good winds from this**. Tap **Save**.

The ring around the stand then shows the wind right now: green is good, yellow is borderline, red is wrong.

@beststand | tab:wind | winds,wind,find
Q: Which stand should I hunt tonight?
K: which stand, best stand today, best stand tonight, best stand tomorrow, which stand for this wind, what stand to sit, where should i sit tonight, where should i sit tomorrow, stand rating, next hunts, plan my hunt, stand for morning, what stand for a north wind, which stand with this wind, where do i go tonight, which one should i hunt, best place to go tomorrow, which blind, which blind tonight, pick between my stands, compare my stands, rank my stands, stand forecast, best stand this evening
A: Set the **Good winds** on each of your stands first. Then open **Wind** and scroll down: it rates every stand for your next six hunts, mornings and evenings, and names the best one for the next hunt.

@pressure | tab:wind | wind,jpat
Q: Where do I see the barometric pressure?
K: pressure, barometer, barometric, pressure trend, rising or falling, falling pressure, cold front, hpa, front coming, graph, glass falling, is the glass falling, air pressure, is a storm coming, storm front, high pressure, low pressure, millibars, barometer rising, pressure dropping, pressure going up
A: Open **Wind** and scroll to **Pressure trend**. It shows if the pressure is rising, steady or falling, how much it changed in the last 3 and 12 hours, and a graph.

@jlog | tab:jrnl#jNew | jpat,jedit,blood
Q: How do I log a deer sighting?
K: log sighting, record deer, saw a deer, seen a deer, saw a buck, journal, hunting log, write down, diary, keep track of deer, enter sighting, note what i saw, log hunt, log a kill, shot a deer log, harvest, saw 3 does, i saw 3 does this morning, seen a big buck, had a buck come in, spotted a deer, write in my journal, keep a record, make an entry, mark down a deer, record what i saw, fawns, record a buck, note a sighting, heard a deer, log a hunt, log my harvest, got my deer, filled my tag
A: 1. Open **Journal** and tap **Log a sighting**.
2. Tap **+** for bucks, does and fawns, and add what they were doing.
3. Tap **Save**.

It fills in the place, wind, temperature, pressure and moon for you. With no signal, the weather fills in later.

@jpat | tab:jrnl | jlog,jedit,pressure
Q: How do I see patterns from my sightings?
K: patterns, deer patterns, stats, statistics, what wind do i see deer in, trends, what time do i see deer, analyze sightings, bucks only, history of sightings, which moon do i see the most bucks, when do i see the most deer, best wind for seeing deer, what days do i see deer, compare hunts, deer stats, look for a pattern, what works best, success, which conditions, charts, graph of my sightings
A: Log at least 3 sightings, then open **Journal** and scroll to **Patterns**. It shows which winds, times of day, pressure and moon you see deer in. You can look at one stand, or bucks only.

Log the does and fawns too. The more you log, the better it gets.

@jedit | tab:jrnl | jlog,jpat,export
Q: How do I change, delete or export journal entries?
K: edit journal, delete sighting, delete journal entry, change sighting, fix entry, export journal, excel, spreadsheet, csv, journal dots on map, hide journal dots, dots on the map, print journal, fix a mistake in my journal, wrong entry, change something in my journal, take out an entry, wrong time on a sighting, erase a sighting, print my journal, open in excel, send my journal, list of everything i saw, save journal to a file, deer dots on the map, remove the deer icons
A: Open **Journal** and tap an entry, then **Edit** or **Delete**.

At the bottom of the tab you can export the whole journal for Excel, or turn off **Show journal entries on the map** to hide the dots.

@blood | tab:jrnl#jBt | jlog,trkrec,sos
Q: How do I track a wounded deer?
K: blood trail, blood, blood tracking, wounded deer, track a deer i shot, i shot a deer, hit a deer, lost blood, mark blood, last blood, recover deer, find my deer, how long to wait, find a deer i shot, trailing, lost my deer, cant find my deer, deer ran off, deer ran away, shot one and it ran, i shot one, hit one and it ran off, wounded, made a bad shot, gut shot, looking for my deer, deer went down, follow the blood, no more blood, ran out of blood, drops, mark drops of blood, hit, how long should i wait after the shot, track it, arrow hit, tracking a wounded animal, recovery
A: 1. Open **Journal** and tap **Start a blood trail**.
2. Tell it where you shot from. Put the crosshair where the deer stood and tap **Set the hit spot**.
3. Pick how long to wait. Keep the app open and it beeps when it's time.
4. Tap **Blood** at each spot you find, and **Lost it** where it runs out.

**Go to last blood** brings you back. Flag the blood with tape too, since GPS is only good to about 5 to 10 m.

@sos | do:sos | soscontacts,truck,offwhat
Q: How does the SOS button work?
K: sos, emergency, 911, whistle, call for help, rescue, im lost, got lost, hurt, injured, accident, sos without signal, does sos call 911, satellite sos, search and rescue, help me, sos with no service, will sos work without service, what does the red button do, does it call for help by itself, who does sos call, press sos by accident, emergency screen, does it alert the police, whistle sound, get rescued, what do i do if im lost, if i get lost, if i get hurt, safety features, turn on the whistle, blow the whistle
A: Tap the red **SOS** button. You get:
- Your coordinates in big print to read to 911, with a call button
- One-tap texts with your location to your emergency contacts
- Three loud whistle blasts, and a guide back to your truck

It doesn't contact anyone until you tap. Calls and texts need some cell coverage, though 911 can use another carrier's. It is not a satellite SOS.

@soscontacts | do:sos | sos,mycoords
Q: How do I add emergency contacts?
K: emergency contact, add contact, who does it text, emergency numbers, add my wife, add phone number, remove contact, change contact, put my dads number in, add dads number, add moms number, number for emergencies, who to text in an emergency, who gets notified, set up emergency contacts, phone numbers, notify my wife, next of kin
A: 1. Tap the red **SOS** button.
2. Under **Emergency contacts**, enter a name and phone number, and tap **Add contact**.

They're kept on your phone. When you tap one, your text app opens with your location filled in, and you press Send.

@night | map:#nightBtn | nightdim,battery,awake
Q: How do I turn on red night mode?
K: night mode, red light, red screen, red eye button, screen too bright, night vision, dark mode, screen is red, turn off red, why is my screen red, everything is red, brightness, dim screen, before daylight, turn off the red, get rid of the red, lights up my face, screen lights up my face, phone is too bright in the stand, blinding, deer see my phone, light from my phone, whole screen is red, phone turned red, screen went red, stuck on red, red filter, eyes, early morning, dim, see in the dark
A: Tap the **red eye button** on the right. The whole screen goes dim red, so it doesn't spoil your night vision. Tap it again to go back.

Set how dark it gets under **More › Night mode**.

@nightdim | tab:more#nDimSl | night
Q: How do I make night mode darker or brighter?
K: night mode too dark, night mode too bright, night mode brightness, how dark, cant see in night mode, adjust red, dimmer, make it dimmer, make it darker, make it brighter, night mode brighter, night mode darker, night mode lighter, red too dark, red too bright, night mode is too dark, night mode is too bright, too dim, too dark to read, red is too dim, red is too strong, make the red lighter
A: Open **More** and slide **How dark**. Turn your phone's own brightness down too.

@wpshare | tab:marks | shared,mycoords,friends
Q: How do I send a spot to someone?
K: share waypoint, send waypoint, text a pin, send pin, share my stand, share location, send a spot to my buddy, share a spot, send coordinates to friend, text a location, send my stand location, send my stand, text my stand to, text a waypoint, text a spot, send a waypoint to someone, give my buddy a spot, give someone my stand, let my buddy know where the stand is, share a pin, send him the spot, send the location of, share a waypoint with, send my camera location, message a spot, show my friend where
A: Tap the waypoint, then tap **Share**. The text has its name, coordinates, a Google Maps link and a link for this app.

@shared | tab:marks#wShared | goto,wpshare
Q: Someone sent me a spot. How do I add it?
K: add shared spot, someone sent me a pin, received a waypoint, add pin from text, import pin, friend sent coordinates, open shared location, got a pin, add spot someone sent, got a text with a pin, text with a pin in it, my buddy sent me a pin, open a pin from a text, buddy sent google maps link, friend sent me a link, sent me a google maps link, sent me his stand, someone texted me coordinates, got a location from someone, got sent a spot, put his spot on my map, open a shared spot, paste a pin, add my buddys stand
A: 1. Copy the whole message they sent.
2. Open **Marks** and tap **Add a shared spot**.
3. Tap **Paste**, and save it.

Plain coordinates and Google Maps links work too.

@goto | do:goto | shared,coordfmt,wpadd
Q: How do I go to GPS coordinates?
K: search coordinates, i have coordinates, coordinates from google earth, enter coordinates, type coordinates, go to coordinates, paste coordinates, look up coordinates, search bar, search for a place, magnifying glass, google maps link, find coordinates, search a town, search address, put in coordinates, got coordinates off facebook, coordinates off, look up a gps location, look at coordinates, plug in coordinates, punch in coordinates, jump to a location, find a place, search for a road, search for a lake, where is this coordinate, find a spot by number, lookup, search button, search
A: Tap **🔎** at the top left, paste or type the coordinates, and tap **Go there**. It reads decimal, degrees/minutes/seconds, UTM, MGRS and Google Maps links.

It doesn't search town names or addresses. For those, find the place in Google Maps and paste its coordinates here.

@base | tab:layers#baseSeg | hist,laser,labels
Q: How do I switch between satellite and topo?
K: satellite, topo map, change map, map type, switch map, base map, map view, aerial, topographic map, different map, map layers, layers, other maps, road map, change the background, change how the map looks, normal map, regular map, go back to satellite, paper map look, looks like a cartoon, cartoon map, drawing map, map looks fake
A: Open **Layers** and choose **Satellite**, **Topo** or **Historical** at the top.

@bareleaf | tab:layers#baseSeg | laser,hist,offline
Q: How do I see photos with the leaves off?
K: leaves off, leaf off, winter photo, winter imagery, winter satellite, fall photo, fall imagery, fall satellite, no leaves, bare trees, snow photo, spring photo, see trails better, trails under trees, see through the leaves, too green, cant see the trails, november photo, april photo, winter map, see the ground
A: Open **Layers**, tap **Leaves off**, and zoom in. The app finds the best photo from late fall, winter or early spring for the spot you're looking at.

The label at the top left says the day it was taken. Tap it to pick another date. If there isn't one there, turn on **Laser ground** instead.

@whatsnew | tab:help#hUpd | update,bareleaf,start
Q: What's new in the app?
K: whats new, new features, list of updates, app updates, update list, what changed, change log, changelog, recent updates, what did you add, latest features, new stuff
A: Every update is listed in this **Help** tab, just below. Tap **App updates** to open it.

@hist | tab:layers#baseSeg | bareleaf,earth,laser
Q: How do I see old satellite photos?
K: historical imagery, old photos, old satellite, past imagery, older pictures, previous years, history, date slider, how old is the photo, when was this picture taken, clear cuts, old cuts, updated imagery, newer photo, imagery date, imagery out of date, recent satellite, how old are these pictures, when were these photos taken, picture is out of date, map is old, new clearcut not showing, new road not showing, look back in time, years ago, before it was cut, what did it look like, last year photo, better satellite, clearer satellite, cut over, cutover, logged, harvested
A: 1. Open **Layers** and tap **Historical**. It needs a signal.
2. Drag the date bar, or tap **Older** and **Newer**. Under it you'll see the day the photo was really taken.
3. Slide the blend to compare then and now.

For winter photos and older ones, tap **Open this spot in Google Earth**.

@earth | tab:layers#geBtn | hist,export
Q: How do I open a spot in Google Earth?
K: google earth, open in google earth, open waypoint in google earth, open a pin in google earth, open my stand in google earth, see a waypoint in google earth, show my stand in google earth, google earth history, earth app, winter photos, leaf off, look at this in google earth, bring up google earth, jump to google earth, better pictures in google earth, view in earth
A: **A waypoint:** tap it on the map or in **Marks**, then tap **Open in Google Earth**. It puts a pin on the exact spot.

**Anywhere else:** press and hold on the map and tap **Google Earth**, or use the button in **Layers** for the middle of your map.

The coordinates get copied too. If Google Earth opens on its home screen, paste them into its search box.

@laser | tab:layers#lyLaser | contours,threed,labels
Q: What's Laser ground?
K: laser, lidar, laser ground, see through trees, trees taken off, bare ground, old roads, hidden trails, ravines, laser map not showing, laser blank, map with no trees, take the trees off, takes trees off, remove the trees, old logging roads, see the old logging roads, skid roads, woods roads, under the trees, through the canopy, leaves off, hidden terrain, ground without trees, grey map with hills, laser scan, laser layer, wont show laser, stone walls, old foundations, dips, see the trees gone, trees gone
A: It shows the bare ground with the trees taken off, from government laser scans. You can pick out ravines, benches, old roads and trails.

Open **Layers**, turn on **Laser ground**, and zoom in close. It covers much of southern Canada. Where there's no scan, you just see the regular map.

@crown | tab:layers#lyCrown | crowncol,owner,wild
Q: How do I see Crown land?
K: crown land, public land, where can i hunt, government land, crown, turn on crown land, hunting land, land i can hunt, crown land not showing, state land, free land to hunt, is this crown, crown or private, crown map, where is crown near me, find crown land, public ground, who can hunt here, public hunting, crown boundaries, lease, leased land, bush land, provincial land
A: Open **Layers** and turn on **Crown & public land**, then zoom in. It uses each province's own maps, and the line under the switches says what's covered where you're looking.

Crown land isn't always open to hunting, so check **Parks, wildlife areas & hunting closures** too.

@crowncol | tab:layers#lyCrown | crown,legend
Q: How do I change the Crown land colour?
K: crown land colour, crown colour, transparency, see through crown land, crown land too dark, change crown color, fade crown land, crown land covering map, crown land hides photo, make crown land lighter, crown land lighter, crown land darker, hard to see through crown land, cant see the photo under the crown land, too much colour, crown land is too bright, make crown land see through, lighten the crown land, crown opacity, solid colour, different colour for public land, public land colour, colourblind, colorblind
A: Turn on **Crown & public land** in **Layers**. The colours and the **Crown land transparency** slider appear right under it. **Standard colours** puts it back.

@legend | tab:layers#legBox | crown,wild,prop
Q: What do the land colours mean?
K: legend, land colours, key, what does green mean, what does red mean, colour on land, land layer colours, shaded area, red area, green area, map key, purple area, pink area, whats the green area, whats the red area, what is the shaded part, shading, different colours on the map, whats the blue area, whats the orange area, hatched, striped, stripes, what does the colour mean, coloured areas
A: Open **Layers** and tap **Legend for the land layers**. It lists the colours for the province you're looking at. Hunting closures show in red.

@wild | tab:layers#lyWild | crown,regs,legend
Q: How do I see parks and areas closed to hunting?
K: parks, wildlife area, wildlife management area, sanctuary, closed to hunting, hunting closure, no hunting zone, game sanctuary, wilderness area, protected area, provincial park, can i hunt here, is it legal to hunt here, is this open to hunting, am i allowed to hunt here, is hunting allowed in this park, hunting allowed, allowed to hunt, wildlife park, national park, bird sanctuary, off limits, no hunting, closed area, restricted, conservation area, nature reserve, where cant i hunt, prohibited
A: Open **Layers** and turn on **Parks, wildlife areas & hunting closures**. Closures show in red.

To check one spot, press and hold on it and tap **Whose land is this?** Your province's hunting guide has the final word.

@fn | tab:layers#lyFn | crown,owner
Q: How do I see First Nation reserves?
K: first nation, first nations, reserve, reserves, native land, indigenous land, mikmaq, settlement land, band land, indian reserve, membertou, eskasoni, treaty land
A: Open **Layers** and turn on **First Nation reserves & settlement lands**. Zoom in to see the boundaries.

@prop | tab:layers#lyProp | owner,crown,legend
Q: How do I see property lines?
K: property lines, property line, lot lines, boundaries, parcels, parcel, pid, pid number, land boundary, survey lines, property lines not showing, where does my land end, yellow lines, private land, edge of my property, where is my line, where does my property end, find my property line, neighbours line, my neighbours lot line, lot line, fence line, edge of the property, where does the neighbours land start, my land, boundary line, plot, parcel lines, cadastral, see my lot, my woodlot lines, property map, property boundary, lines around properties
A: Open **Layers**, turn on **Property lines & PID numbers**, and zoom in close.

They show in Nova Scotia, New Brunswick, PEI and BC. Other provinces don't publish them for free. They're for reference only, not a legal survey.

@owner | tab:layers#landBtn | prop,crown,wild
Q: How do I find out who owns the land?
K: who owns, land owner, landowner, owner name, whose land, whose property, owner of property, who owns this land, permission, private property, acreage of parcel, how many acres is that lot, whose woods, whose field, who does this belong to, name of landowner, whose is it, who owns the field, who owns this lot, who do i ask for permission, contact the landowner, find the owner, name of the owner, is this private, private or public, is it private, posted land, look up pid
A: Press and hold on the spot and tap **Whose land is this?** It tells you if it's Crown land, a park, a wildlife area or First Nation land. Where there are property lines, you also get the PID and acreage.

Owner names aren't free, so it tells you where to look up the PID. Get permission before you hunt.

@labels | tab:layers#lyRoads | base,contours,laser
Q: How do I show roads and place names?
K: roads, road names, place names, labels, town names, lake names, show roads, hillshade, trails, streets, names on map, what is this road called, name of this road, name of the lake, name of the brook, name of the river, show towns, map has no names, street names, woods roads, show trails, highway, shading for hills, words on the map, get rid of the words, get rid of the names, take the names off, hide place names, writing on the map
A: Open **Layers** and look under **Overlays**. Turn on **Roads**, **Place names & boundaries**, or **Hillshade (shows ridges and draws)**.

@measure | do:meas | area,cross,units
Q: How do I measure a distance or acreage?
K: measure, measuring, how many acres, size of my woodlot, distance between, how far, acres, acreage, hectares, area size, ruler, how big is, size of field, range, yardage, yards to, shot distance, measure from my stand to, measure from, measure between, acres is this cut, how big is this field, how big is this cut, how many yards, how far from my stand to, distance from one place to another, two points, how long is, how wide, square, perimeter, tape measure
A: Open **More** and tap **Measure distance & area**. Tap points on the map and the distance adds up. With three points or more, you also get the area in acres and hectares.

Tap **Save as area** to keep it, or **Done** to finish.

@area | tab:marks#aDraw | areaedit,measure,export
Q: How do I draw an area on the map?
K: draw, draw area, draw line, outline, draw a boundary, shade an area, mark an area, trace, polygon, draw my property, outline my land, highlight area, draw a trail, my areas, shade in my hunting area, colour in an area, box in, mark off my land, mark out, highlight my land, put a border around, circle, sketch, draw a line, draw a road, draw a trail on the map, freehand, zone, plot my property
A: 1. Open **Marks** and tap **Draw an area or line**.
2. Tap out the corners, or switch to **Draw** and trace it with one finger. Drag a corner to move it.
3. Tap **Save**, name it, and pick the colours.

@areaedit | tab:marks#aDraw | area,delall
Q: How do I change or delete an area I drew?
K: edit area, delete area, delete drawing, remove line i drew, change area colour, edit shape, hide area, remove area, erase drawing, fix shape, get rid of the shape, remove the shape, take off the line i drew, change the border, move a corner, change fill colour, rename my area, undo my drawing, edit my drawing
A: Tap its outline on the map, or find it in **Marks**. You can change the name and colours, tap **Edit shape** to move corners, or **Delete** it.

@units | tab:more#unitSeg | coordfmt,lang
Q: How do I switch to yards, feet or miles?
K: units, metric, imperial, yards, feet, miles, kilometres, metres, km to miles, mph, fahrenheit, celsius, change to feet, change to yards, change units, knots, wind in mph, in miles, in yards, in feet, in kilometres, acres instead, why is it in metres, why is it in km, american units, american, degrees f, degrees c, dont understand metres
A: Open **More** and scroll to **Units**. Tap **All metric** or **All imperial**, or set distance, elevation, speed and temperature one at a time.

@lang | tab:more#langSeg | units
Q: How do I change the language?
K: language, french, english, francais, change to french, change to english, in french, speak french, spanish, app is in french, its all in french, why is it in french, get it in english, wrong language, frencais, quebec french
A: Open **More**, scroll to **Language**, and pick **English** or **Français**. On **Auto (phone)**, it follows your phone.

The app comes in English and French only.

@backup | tab:more#bAll | newphone,export,wheresaved
Q: How do I back up my waypoints?
K: backup, back up, save my data, dont lose my waypoints, backup file, icloud, save everything, protect my data, copy of my waypoints, keep my stuff safe, save, if my phone breaks, incase i lose my phone, in case my phone breaks, dont want to lose, save my pins, save my stands, keep a copy, store my data, safe copy, save to my computer, download my data, make sure i dont lose
A: Open **More**, scroll to **Backup & export**, and tap **Back up everything**. Save the file to Files, iCloud Drive or Google Drive, or email it to yourself.

It holds your settings, waypoints, tracks, areas, journal and emergency contacts. Do it now and then, because everything lives on this phone only.

@newphone | tab:more#bRes | backup,codeenter,sync
Q: How do I move everything to a new phone?
K: new phone, switch phones, transfer, move to another phone, restore backup, restore, got a new phone, move my waypoints, load backup, change phones, import backup, upgrade phone, switching from iphone to samsung, switch from iphone to android, changing phones, bought a new phone, replace my phone, dropped my phone, broke my phone, got a new one, phone broke, moving from android to iphone, move to iphone, old phone to new phone, put my pins on my new phone, getting a new phone, load my backup, bring back my backup, use my backup
A: 1. On the old phone: **More › Back up everything**, and send yourself the file.
2. On the new phone, add the app to your Home Screen and open it from there.
3. Tap **More › Restore a backup** and pick the file.
4. Enter your access code again. The backup doesn't include it.

Save your offline maps again too.

@lost | tab:more#bRes | wheresaved,backup,install
Q: My waypoints are gone
K: lost my waypoints, waypoints disappeared, waypoints gone, missing waypoints, pins gone, data gone, lost my data, everything is gone, my tracks disappeared, settings gone, lost everything, where did my waypoints go, waypoints missing, nothing is there, app is empty, all my stuff is gone, no waypoints showing, where did all my waypoints go, where did my pins go, where are all my waypoints gone, where did my tracks go, deleted the icon, deleted the app, i deleted the app by accident, lost all my pins, my stuff disappeared, where is all my stuff, cant see any of my stands, pins wont show, nothing saved, not saving, empty, blank list, my stands are not there, cant see my waypoints anymore, cant see my pins
A: Check how you opened the app. The Home Screen icon and the Safari tab keep **separate** copies, so waypoints made in one don't show in the other. Try the other one.

If they're in the wrong one, tap **More › Back up everything** there, then **Restore a backup** in the other.

If the icon was removed from the Home Screen or the browser's data was cleared, only a backup file brings them back.

@wheresaved | tab:more#bAll | backup,privacy,lost
Q: Where is my stuff saved?
K: where is it saved, where is data stored, is my data saved, cloud, account, login, log in, sign in, password, save settings, does it save automatically, do i need an account, username, do i sign up, sign up, do i have to register, email address, is it on the cloud, stored online, where does it keep my pins, how do i save, does it save by itself, server, database, stored on my phone
A: Everything is saved on this phone, as soon as you change it. There's no account, login or cloud copy.

Always open the app from its Home Screen icon, and back up now and then.

@privacy | tab:more#bAll | wheresaved,buddies
Q: Can anyone see my spots?
K: privacy, private, who can see, can sam see my waypoints, secret spots, share my data, is my location shared, tracking me, spy, does it sell my data, can others see my stands, safe, anyone else see, does anyone see my stands, who sees my spots, can people see, are my spots safe, steal my spots, give away my spot, keep my spot secret, does sam get my data, is it tracking me, is someone watching, can the game warden see, hidden, share my location with others, public
A: No. Your waypoints, tracks and journal stay on your phone. Nobody sees them unless you share one, and that includes Sam.

Like any map app, it does ask map and weather services about the area you're looking at.

@buddies | | wpshare,privacy
Q: Can I see where my hunting buddies are?
K: see my buddy, track partner, partner location, friends on map, see other hunters, hunting partner, live location, group hunt, share live location, follow my friend, family can see me, track my kid, track my son, track my wife, track someone, see where someone is, follow another hunter, can my wife see where i am, wife see me, see my wife, watch my buddy, know where my buddy is, see everybody in our party, party hunting, find my friend, see other people, locate my hunting partner, live tracking, location sharing, group
A: No, the app doesn't show other people or share your live location. You can text them a spot: tap a waypoint, then **Share**.

@sync | tab:more#bAll | newphone,backup,wpshare
Q: Can I use it on two phones or a computer?
K: two phones, sync, ipad, tablet, computer, laptop, desktop, pc, both phones, second phone, another device, use on my computer, same waypoints on both, use it on my computer, put it on my computer, bigger screen, on my ipad, on my tablet, chromebook, windows, mac, two devices, my other phone, share pins between phones, same account, log in on another phone, apple watch, watch, smartwatch
A: Yes, open the same link on each one. Each keeps its own waypoints and tracks, and they don't sync.

To copy them over, use **More › Back up everything** on one and **Restore a backup** on the other. The 7 days or access code is also separate on each one.

@export | tab:more#bExp | import,backup,earth
Q: How do I export to Google Earth or another GPS?
K: export, gpx, kmz, kml, garmin, send to google earth, export waypoints, export tracks, gps kit, onx, ihunter, other app, transfer to garmin, open my waypoints in google earth, see my waypoints in google earth, put my waypoints in another app, put these pins in my garmin, send pins to my gps, handheld gps, get my pins out, take my pins to another app, move pins to google earth, save as gpx, save as kmz, download my waypoints, send my waypoints to a computer, share all my waypoints, share all my pins, inreach, send all my pins, all my pins at once, all my stands at once
A: Open **More** and scroll to **Backup & export**.
- **Export KMZ** opens in Google Earth, with your areas too.
- **Export GPX** opens in Garmin and most GPS apps.

To export one track, open it under **Track** and choose there.

@import | tab:more#bImp | export,shared,newphone
Q: How do I import waypoints from another app?
K: import, import gpx, bring in waypoints, load gpx, import from garmin, import from onx, import from gps kit, import kmz, bring over my old waypoints, open gpx file, have a gpx, i have a gpx file, gpx from onx, gpx from ihunter, waypoints from my old app, waypoints from my gps, load waypoints, load my pins, upload, upload waypoints, bring in a file, open a file, add a file, get my old pins in, copy from another app, stuff off my old gps, get my stuff off my old gps, from my old gps
A: Export a **GPX** file from the other app first. Then open **More**, scroll to **Backup & export**, tap **Import GPX** and pick the file.

It reads GPX, not KMZ. For a single spot, use **Marks › Add a shared spot**.

@delall | tab:more#bDel | backup,wpdel
Q: How do I erase everything and start over?
K: delete everything, delete all my data, erase everything, start over, reset, wipe, clear all, factory reset, delete all waypoints, reset settings, default settings, start fresh, clean slate, erase my data, remove all my data, uninstall, delete the app, remove the app, get rid of everything, wipe my pins, put settings back, restore defaults, undo my settings, back to factory, messed up all the settings, settings are messed up, kid messed with it
A: Open **More** and scroll down.
- **Reset settings** only puts the settings back to normal.
- **Delete all my data** erases your waypoints, tracks and the rest. It can't be undone, so tap **Back up everything** first.

@battery | tab:more#awakeOn | night,trkbg,slow
Q: How do I save battery?
K: battery, battery drain, drains battery, battery life, uses a lot of battery, phone dies, save battery, power, phone gets hot, charge, phone goes dead, phone dead by noon, dead battery, battery dies, battery only lasts, runs down, eats battery, battery hog, low battery, battery going down, last all day, power bank, phone cold, phone shuts off in the cold, cold weather, hot
A: - Turn your phone's brightness down, or use red night mode.
- Turn off the moving streaks: **Thermals › Off**.
- With your area saved offline, put the phone in airplane mode. GPS still works on most phones.
- In the stand, lock the phone. Only a recording track needs the screen on.

Keep it warm in an inside pocket, and carry a battery pack.

@awake | tab:more#awakeOn | battery,trkbg
Q: How do I stop the screen from turning off?
K: screen turns off, keep screen on, screen goes black, screen timeout, stay awake, screen locks, screen shuts off, let the screen turn off, phone goes to sleep, screen goes to sleep, keeps locking, stays on, dont want the screen to turn off, screen times out, keeps going black, have to keep touching the screen, auto lock
A: Open **More** and turn on **Keep the screen on while the app is open**. If it still goes dark on iPhone, turn off **Low Power Mode**.

@autogps | tab:more#autoOn | gps
Q: Can GPS start by itself?
K: start gps automatically, auto start, skip start screen, gps every time, have to tap start, open straight to map, automatic gps, make gps turn on when i open it, gps on when app opens, turn on gps by itself, remember my location permission, asks every time, stop asking, skip the first screen, start screen every time, go right to the map, dont want to press start
A: Yes. Open **More** and turn on **Start GPS automatically when the app opens (skip the start screen)**.

@update | | slow,lost,install
Q: How do I get the latest version?
K: update app, new version, latest version, update, app was updated, reload, new features not showing, dont have that button, old version, feature missing, refresh app, cant find the button, not there, where did the button go, i dont see that button, i dont see that option, dont have that option, is there an update, did it update, when was it updated, get the new features, my app looks different, my buddy has a button i dont, mine doesnt have that, where is that button, says reload, updated, newest one, the latest, on the newest version
A: Open the app with a signal. If a bar says **The app was updated**, tap **Reload**.

No bar? Close the app fully, open it again, and do that once more if something is still missing. Updating keeps your waypoints, settings and code.

@slow | tab:layers#lyLaser | offline,thermoff,update
Q: The map is blank, blurry or slow
K: slow, laggy, freezing, frozen, blank map, map not loading, blurry, black screen, grey map, wont load, crash, crashes, glitch, map wont show, stuck loading, bug, app not working, not working, pixelated, fuzzy, broken, problem, white screen, wont open, map went white, whole map white, white map, map is gone, map disappeared, squares missing, tiles, half the map is missing, takes forever, takes a long time, lags, jerky, choppy, locks up, froze, hangs, quits on me, shuts down, closes by itself, acting up, screwed up, messed up, nothing works, doesnt load, error, went wrong, out of focus, grainy, spinning, not showing, trees not showing
A: 1. **Blank or blurry:** you may have no signal and no saved map there. Zoom out a bit, or save the area offline next time.
2. **Slow:** turn off layers you don't need, like **Laser ground** and **Property lines**, and set **Thermals** to **Off**.
3. Close the app fully and open it again with a signal.

Your waypoints are safe. If it keeps up, message Sam on FB and say what phone you have.

@storage | tab:layers#offNew | offdel,trkdel,backup
Q: It says my phone storage is full
K: storage full, storage, out of space, not enough space, how much space, how big is the app, memory full, phone is full, cant save, wont let me save, says full, how many waypoints can i have, limit, how many tracks can i save, takes up space, mb, gigabytes, how much room
A: Back up first with **More › Back up everything**. Then:
- Delete offline maps you don't need under **Layers › Offline maps**. They take the most room.
- Export and delete old tracks.

@friends | tab:help#hInv | install,cost,wpshare
Q: How do I share the app with a friend?
K: share app, send app to friend, tell a friend, invite, app link, link to app, give app to buddy, send link, share this app, recommend app, send the link to my cousin, get the link, whats the link, website, web address, url, qr code, post on facebook, show my friend the app, my buddy wants the app, can my friend use it, how does my buddy get it, pass it on, send this app
A: Open **Help** and tap **Copy invite**. It copies the link with the install steps, ready to paste into a text or a Facebook message.

@videos | tab:help#.vid | start
Q: Are there videos on how to use it?
K: video, videos, youtube, watch, full guide, how to video, demo, youtube link, watch how to, rather watch, video guide, see it in action, show me a video, help video, walkthrough
A: Yes. They're in this **Help** tab, just below. **Full Guide** covers every feature, step by step.

@store | | install,cost,update
Q: Is it in the App Store?
K: app store, google play, play store, find in app store, download from app store, real app, is this a real app, apple store, search the app store, cant find it in the store, why isnt it in the store, itunes, play store link, apk, official
A: No. It's a web app, so you add it to your Home Screen straight from the link. It updates itself, so there's nothing to download from a store.

@regs | tab:sun | legal,wild
Q: What are the hunting seasons and rules?
K: hunting season, season dates, regulations, rules, bag limit, tags, licence, license, zone, when does season open, deer season, hunting laws, zones, can i hunt sunday, hunter orange, moose season dates, how much is a licence, how much is a hunting licence, buy a tag, how many deer can i shoot, how many can i take, when does it open, when does it close, opening day, last day of the season, hunter safety course, is it legal, what calibre is legal, game warden, dnr number, fines, sunday hunting, minimum distance from a house, crossbow season, bow season, rifle season, muzzleloader season
A: The app doesn't have season dates, zones, tags or bag limits. Check your province's hunting guide for those.

It does have legal hours under **Solunar**, and hunting closures under **Layers**.

@cams | map:#markBtn | wptypes,wpadd,jlog
Q: Does it work with my trail cameras?
K: trail cam, trail camera, trailcam, game camera, camera pictures, cell cam, tactacam, spypoint, moultrie, connect camera, see trail cam pictures, deer on my camera, tell me if a deer is on my camera, camera alerts, trail cam photos, load camera pictures, sd card, hook up my cameras, camera batteries, check my camera, pictures from my camera, reconyx, bushnell, browning, stealth cam
A: It doesn't connect to trail cameras. You can mark each one: tap the pin button, pick **Trail cam**, and put the settings or last check in the notes. Log what it sees in the **Journal**.

@species | | find,jlog,blood
Q: Can I use it for moose, turkey or other game?
K: moose, turkey, bear, coyote, duck, ducks, waterfowl, rabbit, elk, other animals, other game, partridge, grouse, fishing, bowhunting, bow, rifle, muzzleloader, rifle caliber, archery, does it work for ducks, hunt moose, moose hunting, moose stand, turkey hunting, bear bait, hog, hogs, caribou, coyotes, fox, trapping, snaring, rabbits, other hunting, only for deer, hiking, atving, fishing spots, mushroom, berry picking, snowmobile
A: Yes for the map, wind, thermals, tracks, waypoints, land layers and SOS. They work for any hunt.

The stand finder, the journal's counts and the blood trail are set up for deer. The stand finder has settings for bow, crossbow and gun.

@where | | crown,laser,prop
Q: Where does the app work?
K: what provinces, does it work in, united states, usa, outside canada, in ontario, in quebec, in alberta, in newfoundland, in new brunswick, other countries, across canada, maine, which areas are covered, coverage, work in nova scotia, work in bc, work in manitoba, work in saskatchewan, work in pei, work in the yukon, work in the us, work in maine, work anywhere, my province, cape breton, does it cover, overseas
A: The map, GPS, wind, thermals, solunar and tracks work anywhere.

The land layers and laser ground are for Canada only. What you get depends on what each province publishes.

@contact | | update,slow
Q: How do I contact Sam?
K: contact sam, get ahold of sam, get hold of sam, talk to sam, reach sam, text sam, talk to someone, who made this app, report a problem, phone number, support, customer service, message sam, suggest a feature, feedback, real person, complain, developer, who is sam, call sam, email, bug to report, report a bug, found a bug, i want to report something, i have an idea, email sam, sams email, sams number, reach out, ask a real person, get help from a person, call someone, call support, need more help, something is wrong, not happy, refund, request a feature, can you add, wish it had, idea for the app, make a suggestion, help line, who do i call, who built this, who designed this, who made it, whos behind this
A: Message him on FB. If something's not working, say what phone you have and what you were doing. A screenshot helps.

@bot | | start
Q: Who am I talking to?
K: are you ai, are you a robot, are you real, are you human, chatgpt, who are you, what are you, bot, artificial intelligence, ask you, what can you do, what can i ask, what can you help with, what do you know, what questions can i ask, is this ai, is this a real person, is this sam, are you sam, whats your name, are you listening, how smart are you, do you work offline
A: I'm the app's built-in help, not a person or a full AI. I match your question to the app's own guide, so I only know about this app.

I work with no signal, and your questions stay on your phone.

@hi | | start,offline,find
Q: Hi
K: hi, hello, hey, good morning, good evening, yo, howdy, bonjour
A: Hi! Ask me how to do anything in the app, like "how do I save a map for no signal?"

@thanks | | start
Q: Thanks
K: thanks, thank you, thx, awesome, great, perfect, cool, good job, that worked, got it, ok
A: You're welcome. Good luck out there!`;
const FRT = `@start
Q: Par où commencer?
K: commencer, débuter, nouveau, première fois, comment ça marche, comment fonctionne l'application, à quoi sert, débutant, fonctions, aperçu, explique, tutoriel, mode d'emploi, instructions, aide, guide, manuel, comment utiliser, nouvel utilisateur, apprendre, montrer, je viens de l'avoir, conseils, mode emploi
A: Voici l'essentiel :
1. Ajoutez l'application à votre écran d'accueil, et ouvrez-la toujours à partir de cette icône.
2. Touchez **Démarrer le GPS et la boussole** et autorisez la position et le mouvement. Vous êtes la flèche orange.
3. Enregistrez votre secteur sous **Couches › Cartes hors ligne** pour qu'il fonctionne sans réseau.
4. Marquez votre camion et vos miradors avec le bouton épingle à droite.

Posez-moi vos questions, ou regardez la vidéo Full Guide plus bas (en anglais).

@install
Q: Comment mettre l'application sur l'écran d'accueil?
K: installer, installation, télécharger l'application, ajouter à l'écran d'accueil, écran d'accueil, icône, mettre sur mon téléphone, raccourci, samsung, android, iphone, avoir l'app sur mon android, mettre sur le cellulaire, installer sur android, icône sur mon écran, ajouter au téléphone, mettre l'app sur
A: %INSTALL%

@fbopen
Q: J'ai ouvert le lien dans Facebook ou Messenger
K: facebook, messenger, ouvert dans facebook, lien facebook, instagram, navigateur de facebook, le lien ouvre dans facebook, cliqué le lien sur facebook, vient de facebook, ouvre dans messenger
A: Facebook ouvre les liens dans son propre petit navigateur, où le GPS et l'enregistrement fonctionnent mal.
1. Touchez **•••** en haut à droite.
2. Choisissez **Ouvrir dans Safari** sur iPhone, ou **Ouvrir dans Chrome** / **Ouvrir dans un navigateur externe** sur Android.
3. Ajoutez ensuite l'application à votre écran d'accueil.

@cost
Q: L'application est-elle gratuite?
K: gratuit, gratuite, prix, coût, combien ça coûte, payer, acheter, abonnement, essai, 7 jours, sept jours, essai terminé, jours restants, expiré, argent, besoin d'un code, où avoir un code, obtenir un code, qu'est-ce qui arrive après l'essai, après les 7 jours, faut-il payer, gratuit pour toujours, carte de crédit, essai fini, après l'essai, ça coûte
A: %TRIAL%L'application est gratuite pendant 7 jours, avec toutes les fonctions. Ensuite, il faut un code d'accès : écrivez à Sam sur FB pour en avoir un.

Vos repères et vos traces restent sur votre téléphone dans tous les cas.

@codeenter
Q: Où entrer mon code d'accès?
K: entrer le code, entrer mon code, code d'accès, débloquer, activer, j'ai un code, où mettre le code, taper le code, utiliser le code, je mets le code, mettre le code, code, sam m'a donné un code, reçu un code, reçu mon code, comment débloquer, déverrouiller, case du code, sam m'a envoyé un code
A: %TRIAL%Ouvrez **Plus**. La case du code est en haut : tapez-le et touchez **Débloquer**. Si vos 7 jours sont déjà passés, la case est sur l'écran qui s'ouvre avec l'application.

Il débloque l'application pour de bon sur ce téléphone.

@codebad
Q: Mon code d'accès ne fonctionne pas
K: code ne fonctionne pas, code invalide, code refusé, mauvais code, code marche pas, bloqué, redemande le code, perdu mon code, oublié mon code, mon code n'est pas bon, code pas bon, il dit que le code ne fonctionne pas, prend pas mon code, n'accepte pas mon code, code expiré, redemande un code
A: Les codes ont 8 lettres et chiffres, comme ABCD-2345.
- Vérifiez les caractères semblables et les espaces en trop.
- Ouvrez l'application à partir de son icône. Un code entré dans Safari ne débloque pas l'icône, car le téléphone garde les deux séparés.

Toujours bloqué? Écrivez à Sam sur FB.

@gps
Q: Mon GPS ne fonctionne pas
K: gps ne fonctionne pas, gps marche pas, pas de gps, gps éteint, activer le gps, démarrer le gps, ne trouve pas ma position, position bloquée, localisation, autoriser la position, où suis-je, ma position, permission, pas de flèche, mauvaise position, gps, il me trouve pas, me trouve pas, ne me voit pas, ma position est fausse, signal gps perdu, cherche le gps, je ne suis pas sur la carte, où je suis, gps bloqué
A: %GPS%1. Touchez la pastille GPS en haut à gauche, ou le bouton flèche à droite, et autorisez la position.
2. Si elle est bloquée sur iPhone : **Réglages › Confidentialité et sécurité › Service de localisation › Sites Web Safari**, puis choisissez **Lorsque l'app est active**. Sur Android : **Chrome › ⋮ › Paramètres › Paramètres des sites › Position**.
3. Mettez-vous à découvert une minute. La première position prend plus de temps sous les arbres ou à l'intérieur.

Le GPS fonctionne sans réseau cellulaire.

@accuracy
Q: Le GPS est-il précis?
K: précision, précis, point vert, point jaune, point rouge, couleur du gps, gps saute, position qui bouge, gps faible, signal faible, à combien de mètres, combien de pieds, exact, exactitude, plus ou moins, gps rouge, gps jaune, position saute
A: %GPS%La pastille en haut à gauche vous le dit : **vert** à moins de 10 m, **jaune** à moins de 30 m, et **rouge** pour un signal faible.

En forêt, comptez environ 5 à 10 m. Restez immobile à l'endroit le plus dégagé possible et ça se stabilise.

@arrow
Q: La boussole ou la flèche pointe du mauvais côté
K: boussole, boussole fausse, flèche du mauvais côté, calibrer la boussole, étalonner, nord magnétique, nord géographique, déclinaison, mauvaise direction, boussole ne fonctionne pas, la flèche ne tourne pas, cap, direction à l'envers, boussole décalée, boussole mélangée, réparer la boussole, de quel côté je regarde, boussole tourne
A: 1. Faites des 8 avec le téléphone quelques fois, loin du camion, de la carabine et de tout aimant dans l'étui.
2. Si vous voyez **Touchez pour activer la boussole** en haut, touchez-le et autorisez.
3. Encore décalée? Alignez-vous sur un chemin droit, ouvrez **Plus** et ajustez **Ajuster la boussole** jusqu'à ce que la flèche corresponde.

Laissez **Nord géographique (comme la carte)** pour que tout concorde avec la carte.

@follow
Q: Comment centrer la carte sur moi?
K: centrer la carte, centrer sur moi, me suivre, revenir à ma position, me trouver sur la carte, recentrer, mode boussole, carte tourne avec moi, arrêter de suivre, la carte bouge toute seule, carte bouge avec moi, reste sur moi, garder la carte sur moi, je ne peux pas déplacer la carte, retourner où je suis, montre où je suis
A: Touchez le **bouton flèche** à droite.
- **Une fois** : la carte reste centrée sur vous.
- **Encore une fois** : mode boussole, la carte tourne avec vous.

Pour arrêter, glissez la carte avec un doigt.

@north
Q: Comment remettre le nord en haut?
K: nord en haut, carte à l'envers, carte de travers, redresser la carte, carte tournée, remettre à plat, réinitialiser la carte, carte penchée, toute de travers, carte tout croche, carte croche, tourner la carte droite, remettre droit, remettre la carte droite
A: Touchez la **boussole** en haut à droite. La carte revient à plat, avec le nord en haut.

@zoom
Q: Comment zoomer, tourner et incliner la carte?
K: zoomer, zoom, agrandir, tourner la carte, pivoter, pincer, deux doigts, gestes, déplacer la carte, boutons de la carte, à quoi servent les boutons, carte, plus proche, voir de plus près, rapprocher, éloigner, grossir, bouger la carte, tourner autour, gros plan, voir en gros plan, plus gros
A: Utilisez deux doigts sur la carte :
- **Pincez** pour zoomer
- **Tournez** pour la faire pivoter
- **Glissez les deux vers le haut ou le bas** pour l'incliner

La boussole en haut à droite remet tout à plat, nord en haut.

@tilt
Q: Comment incliner la carte au ras du sol?
K: incliner, inclinaison, ras du sol, horizon, voir le ciel, pencher la carte, n'incline pas, angle, vue de côté, vue du sol, coucher la carte, regarder la colline de côté
A: 1. Touchez **3D** pour relever les collines.
2. Posez deux doigts côte à côte, à la même hauteur et à environ 2 cm l'un de l'autre.
3. Glissez les deux droit vers le **haut**. Glissez vers le bas pour remettre à plat.

Si ça zoome ou tourne, vos doigts se sont écartés ou ont pivoté. Touchez la boussole pour revenir à plat.

@threed
Q: Comment activer la 3D?
K: 3d, trois d, collines, relief, voir les collines, montagnes, crêtes, désactiver la 3d, terrain, voir en 3d, vallées, montagne, 3d marche pas, vue plate
A: Touchez le bouton **3D** à droite. Les collines, crêtes et coulées se relèvent. Touchez encore pour revenir à plat.

@cross
Q: C'est quoi, le réticule au milieu?
K: réticule, croix au milieu, cible, chiffres en haut, lecture, altitude, élévation, hauteur du terrain, distance d'un endroit, c'est à quelle distance, à quelle distance, c'est haut comment, hauteur, à quelle hauteur, combien de mètres d'altitude, chiffres sous le gps, c'est quoi les chiffres, c'est loin comment, distance de moi
A: Le réticule marque le milieu de la carte. La ligne de chiffres en haut à gauche décrit cet endroit : ses coordonnées, sa distance et sa direction par rapport à vous, et son altitude.

Glissez la carte pour mettre le réticule sur ce que vous voulez vérifier.

@crosshide
Q: Comment cacher le réticule?
K: cacher le réticule, enlever la croix, désactiver le réticule, enlever les chiffres en haut, réticule disparu, enlever le réticule, réticule dans le chemin
A: Ouvrez **Plus** et désactivez **Afficher le réticule et sa lecture**. Réactivez-le au même endroit.

@coordfmt
Q: Comment changer le format des coordonnées?
K: format des coordonnées, dms, ddm, utm, mgrs, degrés décimaux, degrés minutes secondes, changer les coordonnées, latitude longitude, autre format, grille militaire, minutes secondes, changer les chiffres
A: Touchez la ligne de chiffres en haut à gauche. Chaque touche passe entre décimal, DMS, DDM, UTM et MGRS. Vous pouvez aussi choisir sous **Plus › Coordonnées**.

@mycoords
Q: Comment avoir mes propres coordonnées?
K: mes coordonnées, coordonnées gps, copier ma position, copier les coordonnées, envoyer ma position, texter ma position, donner ma position, latitude longitude, coordonnées pour le 911, dire où je suis, coordonnées d'où je suis, envoyer où je suis, position exacte
A: Ouvrez **Plus** et regardez sous **Coordonnées**. Touchez **Copier** à côté de **Moi**, puis collez dans un texto.

Pour un autre endroit, appuyez longuement sur la carte et touchez **Copier les coordonnées**. En cas d'urgence, utilisez le bouton rouge **SOS**.

@press
Q: À quoi sert l'appui long?
K: appui long, appuyer longtemps, appuyer longuement, garder le doigt, maintenir, menu sur la carte, tenir le doigt sur la carte, peser longtemps, menu qui s'ouvre
A: Gardez le doigt sur un endroit de la carte et un menu s'ouvre pour cet endroit :
- **Déposer un repère** ou **Aller ici**
- **À qui est ce terrain?**
- **Copier les coordonnées**
- **Trouver le meilleur mirador près d'ici**
- **Noter une observation ici**
- **Google Earth**

@wpadd
Q: Comment marquer un repère?
K: ajouter un repère, déposer un repère, marquer un endroit, épingle, mettre une épingle, enregistrer un endroit, marquer mon mirador, nouveau repère, créer un repère, marquer ma position, marquer un frottage, marquer un grattage, ajouter un mirador, marquer mon camion, waypoint, ajouter une caméra, repère, garder un endroit, sauvegarder un endroit, marquer où j'ai vu, mettre un point, mettre un repère, ajouter mon mirador, placer ma cache, marquer une piste, me souvenir d'un endroit, ajouter un point
A: **Là où vous êtes :** touchez le bouton épingle à droite.

**Ailleurs :** appuyez longuement sur la carte, puis touchez **Déposer un repère**.

Choisissez ce que c'est, donnez-lui un nom et touchez **Enregistrer**.

@wptypes
Q: Quels types de repères y a-t-il?
K: types de repères, icônes, symboles, icône du repère, sortes de repères, épingle appât, épingle caméra, parcelle, quelles icônes, différentes icônes, sortes d'icônes
A: Mirador, cache au sol, chevreuil vu, frottage, grattage, reposée, sentier de gibier, caméra, appât, parcelle, eau, piste de sang, récolte, camion, camp, danger et une simple épingle.

Les miradors et les caches ont des outils de plus pour les bons vents. Marquer votre **Camion** vous donne un bouton qui vous y ramène.

@wpedit
Q: Comment renommer ou modifier un repère?
K: modifier un repère, renommer un repère, changer le nom, changer l'icône, changer le type, ajouter des notes, notes du repère, modifier mon mirador, mettre une note, écrire une note, note sur mon mirador, note sur un repère, commentaire, changer le nom de mon mirador, corriger le nom, mauvaise icône, renommer
A: 1. Touchez le repère sur la carte, ou dans **Repères**.
2. Touchez **Modifier**.
3. Changez le nom, le type ou les notes, et touchez **Enregistrer**.

@wpmove
Q: Comment déplacer un repère?
K: déplacer un repère, bouger un repère, déplacer mon mirador, repère au mauvais endroit, mauvaise place, repositionner, ma cache est à la mauvaise place, mirador à la mauvaise place, pas à la bonne place, ajuster un repère, déplacer ma cache
A: 1. Glissez la carte pour mettre le réticule au bon endroit.
2. Touchez le repère, puis **Déplacer au réticule**.

S'il est trop loin pour voir les deux, ouvrez-le plutôt dans **Repères**.

@wpdel
Q: Comment supprimer un repère?
K: supprimer un repère, effacer un repère, enlever un repère, supprimer une épingle, supprimer un mirador, enlever un mirador, vieux repères, vieux miradors, ôter un repère, me débarrasser d'un repère, supprimer mon mirador, épingle par erreur, repère par erreur, mis par erreur
A: Touchez le repère sur la carte, ou dans **Repères**, puis **Supprimer**. L'application demande avant, parce que c'est définitif.

@wplist
Q: Où sont mes repères enregistrés?
K: liste des repères, voir mes repères, trouver mes repères, où sont mes repères, mes miradors, endroits enregistrés, mes épingles, tous mes endroits, trouver une épingle, le plus proche, voir tous mes miradors, mes caches
A: Ouvrez **Repères**. Ils sont classés du plus proche au plus loin, avec la distance et la direction. Touchez-en un pour l'ouvrir, ou touchez sa flèche pour y être guidé.

@navto
Q: Comment me rendre à un endroit?
K: navigation, naviguer, aller à un repère, me guider, direction, itinéraire, aller à mon mirador, trouver mon mirador dans le noir, me rendre, marcher jusqu'à, amène-moi à, mène-moi à, ramène-moi à mon mirador, comment aller à ma cache, dans quelle direction est mon mirador, montre-moi le chemin, aller à ma caméra
A: 1. Ouvrez **Repères** et touchez la flèche à côté du repère. Ou appuyez longuement sur la carte et touchez **Aller ici**.
2. Suivez la barre en haut : elle montre la distance et de combien tourner à gauche ou à droite.

Elle vous guide en ligne droite, alors attention à l'eau et aux pentes raides. Elle vous avise quand vous êtes à environ 10 m.

@navstop
Q: Comment arrêter la navigation?
K: arrêter la navigation, arrêter le guidage, annuler la direction, enlever la ligne, enlever la barre du haut, fin de navigation, fermer la barre, enlever la flèche, arrêter de me guider, je suis arrivé
A: Touchez **Fin** sur la barre en haut de la carte.

@truck
Q: Comment retourner à mon camion?
K: retourner au camion, trouver mon camion, revenir au camion, où est mon camion, où suis-je stationné, sortir du bois, retrouver mon chemin, vtt, véhicule, ramène-moi au camion, comment sortir du bois, retrouver le chemin, chemin pour sortir, plus mon chemin, je trouve plus mon chemin, retourner au camp, revenir au chemin, quatre-roues, côte à côte, sortir d'ici
A: Marquez-le en vous stationnant : touchez le bouton épingle et choisissez **Camion**. Au retour, ouvrez **Repères** et touchez **Me guider jusqu'au camion**. L'écran SOS a le même bouton.

Pas marqué? Si vous avez enregistré une trace en entrant, suivez cette ligne.

Si vous êtes perdu, arrêtez-vous et touchez le bouton rouge **SOS**.

@trkrec
Q: Comment enregistrer une trace?
K: enregistrer une trace, commencer l'enregistrement, enregistrer mon parcours, enregistrer mon trajet, suivre mon parcours, tracer ma marche, pause, trace de ma marche, enregistrer ma marche, enregistrer où je marche, trace, garder mon chemin, enregistrer mon chemin, dessiner où je marche, tracer mon sentier, enregistrer un sentier, enregistrer ma chasse
A: 1. Ouvrez **Trace** et touchez **Commencer l'enregistrement**.
2. Touchez **Pause** quand vous arrêtez un moment.
3. Touchez **Arrêter et enregistrer** à la fin, et donnez-lui un nom.

Gardez l'application ouverte et l'écran allumé pendant l'enregistrement.

@trkstop
Q: Comment arrêter et garder une trace?
K: arrêter l'enregistrement, arrêter la trace, sauvegarder la trace, terminer la trace, jeter l'enregistrement, finir ma trace, fini de marcher, garder la trace, arrête d'enregistrer, arrêter d'enregistrer
A: Ouvrez **Trace** et touchez **Arrêter et enregistrer**. Donnez-lui un nom et touchez **Enregistrer**, ou touchez **Jeter la trace**.

@trkbg
Q: Pourquoi ma trace s'est-elle arrêtée?
K: trace arrêtée, trous dans la trace, trace incomplète, ligne droite dans la trace, arrière-plan, téléphone verrouillé, écran éteint, dans ma poche, la trace n'a pas enregistré, arrête tout le temps, pourquoi ma trace a arrêté, ma trace a arrêté, trace coupée, téléphone dans ma poche, trace coupe, trace saute, arrête d'enregistrer tout seul, écran doit rester allumé, continue en arrière-plan
A: L'iPhone met les apps Web en pause quand l'écran se verrouille ou que vous changez d'app. La trace s'arrête alors jusqu'à votre retour.

Gardez l'application ouverte et l'écran allumé. Elle garde l'écran éveillé pour vous, alors baissez la luminosité pour ménager la batterie.

@trkview
Q: Comment afficher ou masquer mes traces?
K: voir mes traces, afficher une trace, masquer une trace, vieilles traces, couleur de la trace, renommer une trace, distance marchée, lignes sur ma carte, cacher les traces, changer la couleur d'une trace, couleur d'une trace, combien de km j'ai marché, combien j'ai marché, distance parcourue, j'ai marché, kilomètres marchés, voir où j'ai marché, trace de l'an passé
A: Ouvrez **Trace** et descendez à **Traces enregistrées**.
- Touchez l'**œil** pour en afficher ou masquer une.
- Touchez la trace pour voir sa distance et son temps, la renommer ou changer sa couleur.

@trkdel
Q: Comment supprimer une trace?
K: supprimer une trace, effacer une trace, enlever une trace, vieilles traces, ôter une trace, trace que je veux plus
A: Ouvrez **Trace**, touchez la trace sous **Traces enregistrées**, puis **Supprimer**. C'est définitif.

@wind
Q: Comment voir le vent?
K: vent, direction du vent, vitesse du vent, rafales, prévisions, météo, température, pluie, neige, humidité, vent demain, vent ce soir, prochaines 24 heures, il vente, vent pour demain matin, vent en fin de semaine, va-t-il venter, va-t-il pleuvoir, va-t-il neiger, froid demain, quel temps, vent en ce moment, quel vent
A: %WIND%Le bouton vent en bas à gauche le montre en direct. Touchez-le, ou ouvrez **Vent**, pour les rafales, la température et la pression. Faites défiler **Prochaines 24 heures** pour planifier.

Les prévisions ont besoin de réseau pour se mettre à jour. Sans réseau, vous voyez les dernières reçues.

@windfrom
Q: Dans quel sens pointe la flèche du vent?
K: flèche du vent, sens du vent, d'où vient le vent, vent du nord-ouest veut dire, vent de face, vent de dos, lire le vent, vent dans le dos, est-ce que le vent est de face, vent vient d'où, lettres du vent, vent arrière
A: La flèche pointe là où le vent **s'en va**. Les lettres disent d'où il **vient** : « NO » veut dire qu'il souffle du nord-ouest vers le sud-est, et votre odeur aussi.

En mode boussole, l'application vous dit aussi si le vent est de face ou de dos.

@windat
Q: Comment voir le vent ailleurs?
K: vent ailleurs, vent à un autre endroit, vent à mon mirador, vent au camp, prévisions d'un autre endroit, météo à mon secteur, vent de la maison, vent à l'autre camp, vent là-bas, vent chez mon chum, vent pour un autre endroit
A: 1. Déplacez la carte à cet endroit.
2. Ouvrez **Vent** et touchez **Au centre de la carte**.

Touchez **À ma position GPS** pour revenir. Pour vos miradors, réglez leurs **Bons vents** et l'onglet Vent les note pour vos prochaines chasses.

@windwrong
Q: Le vent semble faux ou vieux
K: vent faux, vent pas bon, vent ne se met pas à jour, vieilles prévisions, actualiser le vent, pas de prévisions, d'où vient la météo, vent différent, vent pas à jour, mis à jour il y a, vent pas pareil, vent n'est pas bon, le vent est faux, prévision ne charge pas, la précision du vent
A: Ouvrez **Vent** et touchez **Actualiser**. Il faut du réseau, et l'heure de la dernière mise à jour est indiquée.

C'est une prévision pour le secteur : collines, arbres et coulées peuvent dévier le vent au sol. Vérifiez toujours sur place avec une bouteille de poudre ou de l'asclépiade.

@therm
Q: C'est quoi, les thermiques?
K: thermiques, thermique, courants d'air, air qui monte, air qui descend, thermiques du matin, thermiques du soir, odeur qui monte, odeur qui descend, quand les thermiques changent, air chaud, air froid, air qui descend la montagne, explique les thermiques, thermiques fiables
A: Ce sont de lents courants d'air dans les collines. L'air chauffé par le soleil monte la pente durant le jour. L'air froid descend le soir, la nuit et tôt le matin, et emporte votre odeur.

Rapprochez la carte et ouvrez **Thermiques** pour les voir. Ce sont des estimations : vérifiez avec une bouteille de poudre ou de l'asclépiade.

@thermcol
Q: Que veulent dire les traits de couleur?
K: traits, lignes de couleur, lignes qui bougent, traits bleus, traits orange, traits blancs, mauve, violet, traits jaunes, lueur bleue, lueur orange, signification des couleurs, couleurs, lueur dans la vallée, bleu dans la vallée, petites lignes, que veulent dire les lignes, points qui bougent, lignes blanches, lignes orange, lignes bleues
A: - **Orange :** l'air monte
- **Bleu :** l'air froid descend; une lueur bleue montre où il s'accumule
- **Violet :** entre les deux
- **Blanc :** le vent au sol
- **Jaune :** votre odeur, quand la carte est inclinée

@thermtime
Q: Comment voir les thermiques pour plus tard?
K: thermiques demain, thermiques ce soir, thermiques à la première lumière, thermiques demain matin, heure de la prévision, planifier, glisser l'heure, thermiques à la noirceur, thermiques à la barre du jour, thermiques plus tard, thermiques dans 3 heures
A: Ouvrez **Thermiques** et glissez **Heure de la prévision**, jusqu'à 24 heures d'avance. Mettez le réticule sur un mirador et glissez à la première ou à la dernière lumière.

@thermoff
Q: Comment enlever les traits qui bougent?
K: désactiver les thermiques, cacher les thermiques, enlever les traits, arrêter l'animation, enlever les lignes, trop de choses sur la carte, flèches, nettoyer la carte, enlève les petites lignes, enlever les petites lignes, ôter les lignes, lignes me dérangent, juste la carte, carte trop chargée, je vois rien avec les lignes, arrêter les lignes
A: Ouvrez **Thermiques**. Sous **Sur la carte**, touchez **Éteint**, ou **Flèches** pour quelque chose de plus calme. Avec **Flux animé**, vous pouvez couper seulement les thermiques ou seulement le vent.

@cone
Q: C'est quoi, le cône d'odeur?
K: cône d'odeur, cône, odeur, où va mon odeur, les chevreuils vont me sentir, senteur, cône jaune, enlever le cône, cône du réticule, est-ce que mon odeur va vers, mon odeur s'en va où, odeur vers les chevreuils, direction de mon odeur, triangle jaune
A: Il montre où va votre odeur, avec le vent et les thermiques ensemble. Ouvrez **Thermiques** et activez **Cône d'odeur**.

Choisissez **Cône à partir de moi**, ou **Cône à partir du réticule** pour vérifier un mirador avant d'y aller.

@solunar
Q: C'est quoi, les périodes solunaires?
K: solunaire, majeure, mineure, meilleur moment pour chasser, quand les chevreuils bougent, étoiles, meilleure journée, activité, heures d'activité, quand chasser, bonne journée pour chasser, demain est une bonne journée, est-ce que les chevreuils bougent, meilleures heures, 4 étoiles, influence de la lune
A: Ce sont des moments où les chevreuils bougeraient plus, calculés selon la lune.
- **Majeures**, environ 2 heures : lune au plus haut ou au plus bas.
- **Mineures**, environ 1 heure : lever et coucher de la lune.
- **Plus d'étoiles** : meilleure journée. Une étoile sur une période : elle tombe au lever ou au coucher du soleil.

Ouvrez **Lune** pour aujourd'hui et les 7 prochains jours. C'est une théorie populaire, pas prouvée : la météo et le rut comptent plus.

@moon
Q: Où voir la phase de la lune?
K: lune, phase de la lune, pleine lune, nouvelle lune, lever de la lune, coucher de la lune, prochaine pleine lune, la lune est pleine, lune ce soir, quartier de lune
A: Ouvrez **Lune**. La phase est en haut. Descendez pour le lever, le coucher et la prochaine pleine lune.

@legal
Q: Quelles sont les heures légales de chasse aujourd'hui?
K: heures légales, heure légale, lever du soleil, coucher du soleil, première lumière, dernière lumière, quand commencer à chasser, quand arrêter, demi-heure avant, aube, brunante, crépuscule, à quelle heure il fait noir, à quelle heure le soleil se couche, le soleil se couche, le soleil se lève, quand il fait noir, à quelle heure je peux tirer, quand je peux tirer, jusqu'à quelle heure, heure pour tirer, barre du jour, noirceur
A: %LEGAL%Ouvrez **Lune** et descendez à **Soleil**. Vous y verrez la première lumière, le **Début légal**, le lever, le coucher et la **Fin légale** pour votre endroit. Les flèches changent de jour.

Lisez la note en bas pour votre province, et vérifiez votre guide de chasse quand c'est serré.

@solchip
Q: Comment cacher la bannière solunaire sur la carte?
K: cacher solunaire, bannière lune, message de la lune en haut, enlever solunaire, désactiver solunaire, message de lune, enlever le message de la lune, période mineure en haut
A: Ouvrez **Lune**, descendez, et désactivez **Afficher la période solunaire en cours sur la carte**.

@offline
Q: Comment utiliser l'application sans réseau?
K: hors ligne, cartes hors ligne, sans réseau, pas de réseau, pas de signal, sans service, sans internet, sans données, enregistrer la carte, télécharger la carte, enregistrer un secteur, mode avion, dans le bois, en forêt, pas de wifi, pas de barres, pas de barres au camp, zéro barre, mauvais réseau, avoir la carte avant de partir, carte au camp, préparer mon voyage, fond du bois, carte sans réseau, avant de partir
A: %OFFL%Enregistrez votre secteur avant de partir, pendant que vous avez du réseau :
1. Ouvrez **Couches** et touchez **Enregistrer un secteur pour l'utiliser hors ligne**.
2. Déplacez la carte pour que le cadre bleu couvre votre secteur, puis **Enregistrer ce secteur**.
3. Choisissez le détail et touchez **Télécharger**.
4. Gardez l'application ouverte jusqu'à la fin.

@offwhat
Q: Qu'est-ce qui fonctionne sans réseau?
K: qu'est-ce qui marche sans réseau, gps sans réseau, fonctionne hors ligne, besoin d'internet, utilise des données, qu'est-ce qui fonctionne hors ligne, ça marche sans réseau, si je perds le réseau, besoin de réseau, combien de données
A: Avec votre secteur enregistré, tout ceci fonctionne : carte satellite, 3D, courbes de niveau, GPS, boussole, repères, traces, thermiques, solunaire, journal, piste de sang et écran SOS.

Il faut du réseau pour : de nouvelles prévisions du vent, les photos historiques et **À qui est ce terrain?**

@offdel
Q: Comment mettre à jour ou supprimer une carte hors ligne?
K: supprimer une carte hors ligne, supprimer un secteur, libérer de l'espace, mettre à jour la carte, téléchargement arrêté, secteur incomplet, reprendre le téléchargement, grosseur des cartes, téléchargement bloqué, téléchargement gelé, vieilles cartes, carte enregistrée ne marche pas, enlever une carte
A: Ouvrez **Couches** et descendez à **Cartes hors ligne**. Sous chaque secteur :
- **Mettre à jour** le rafraîchit, ou termine un téléchargement arrêté.
- **Supprimer** libère l'espace.
- **Afficher** vous y amène.

@contours
Q: Comment activer les courbes de niveau?
K: courbes de niveau, courbes, lignes d'altitude, topographique, pente, à quel point c'est à pic, replat, col, resserrement, lignes de contour, voir les pentes, terrain plat, où c'est à pic, trouver un col, trouver un replat, dénivelé
A: Ouvrez **Couches**, activez **Courbes de niveau**, puis rapprochez la carte. Des lignes serrées veulent dire une pente raide, et espacées, un terrain plat.

Cherchez les replats (une marche plate dans la pente), les cols (un creux entre deux hauteurs) et les endroits où les lignes se resserrent.

@find
Q: Comment trouver le meilleur endroit pour un mirador?
K: trouver un mirador, meilleur endroit, où mettre mon mirador, où chasser, choisir un endroit, meilleure place, trouver des chevreuils, où sont les chevreuils, recommander un endroit, emplacement du mirador, mirador, miradors, chevreuil, chevreuils, où je devrais m'installer, où m'installer, où installer, bonne place, bonne place pour chasser, dis-moi où chasser, installer une cache, nouvelle place, meilleur arbre, par où passent les chevreuils, où passent les chevreuils, suggérer un endroit, repérage
A: 1. Ouvrez **Repères** et touchez **Trouver un mirador**.
2. Réglez le centre du secteur, la distance, d'où arrivent les chevreuils et votre arme.
3. Touchez **Remplir selon les 3 derniers mois ici** pour vos vents habituels.
4. Touchez **Trouver les meilleurs endroits**.

Lancez-le avec du réseau la première fois. C'est une estimation : marchez-y et cherchez des signes.

@findbait
Q: Où mettre mon appât?
K: appât, pommes, maïs, mangeoire, parcelle, où mettre l'appât, ajouter un appât, autour de mon appât, chasser à l'appât, déplacer l'appât, déplacé mes pommes, tas de pommes, carottes, à quelle distance de l'appât, bloc de sel, saline, où mettre les pommes, maïs en arrière du camp, où je m'assois
A: **Si vous pouvez le déplacer :** ouvrez l'outil, choisissez **Partout dans le secteur** et lancez-le. Choisissez un endroit, puis touchez **Appât** : l'application calcule où le mettre.

**S'il doit rester en place :** choisissez **Autour de mon appât**, et elle cherche un mirador à portée.

Vérifiez que l'appâtage est permis là où vous chassez.

@findread
Q: Comment lire les résultats du mirador?
K: résultats du mirador, que veut dire 1 2 3, lueur orange, pourcentage, bon moyen risqué, note, vents verts jaunes rouges, autre choix, pourquoi ici, comprendre les résultats, pourquoi cet endroit, pourquoi il a choisi, que veut dire le pourcentage, c'est quoi la note, est-ce fiable, comment il décide, que veut dire risqué, fiable
A: - **1** est le meilleur endroit. **2** et **3** sont d'autres choix.
- **Bon, Moyen ou Risqué** : combien de chevreuils devraient arriver sans vous sentir.
- La **lueur orange** montre les passages les plus faciles.
- Sous chacun, les vents **verts** sont bons, les **jaunes** sont limites, les **rouges** sont mauvais. Touchez-en un pour voir votre odeur en jaune.

Touchez **Pourquoi ici?** pour les raisons, et **Enregistrer** pour le garder.

@findblue
Q: C'est quoi, la ligne bleue du mirador?
K: ligne bleue, bouton calme, calme, odeur dans le ravin, odeur dans le ruisseau, odeur qui coule, ravin, odeur descend le ruisseau, journée sans vent, air froid emporte mon odeur, ruisseau
A: C'est là où votre odeur descend par air froid et calme, à la première et à la dernière lumière : dans la pente, dans le ravin le plus proche, puis le long du ruisseau. Vous pouvez avoir le vent de face pendant que votre odeur coule jusqu'aux chevreuils.

Touchez **Calme** pour la voir.

@findsmell
Q: Les chevreuils me sentent à mon mirador
K: chevreuils me sentent, m'ont senti, repéré, écarter un endroit, mauvais mirador, bouton nez, ne plus choisir cet endroit, chevreuils se sauvent, se font sentir, sentent tout le temps, sentent chaque fois, éviter un endroit, ne plus prendre mon vieux mirador, chevreuil souffle, les chevreuils me sentent toujours
A: Dites-le à l'outil :
1. Enregistrez ce mirador comme repère.
2. Ouvrez **Trouver un mirador** tout près.
3. Activez 👃 à côté de votre mirador, et lancez.

L'application ne choisit plus cet endroit et apprend quels vents et thermiques vous y ont trahi.

@winds
Q: Comment régler les bons vents d'un mirador?
K: bons vents, vent pour mon mirador, bon vent, quels vents, planificateur de vent, anneau du mirador, anneau vert, anneau rouge, anneau jaune, cercle autour du mirador, vent d'ouest est bon, dire quel vent est bon, couleur autour de mon mirador, mon mirador est rouge, mon mirador est vert, quel vent pour ce mirador
A: 1. Touchez un mirador ou une cache, puis **Bons vents**.
2. Touchez chaque vent qui lui convient : la direction **d'où** souffle le vent.
3. Pas certain? Touchez d'où arrivent les chevreuils, puis **Choisir les bons vents à partir de ça**. Touchez **Enregistrer**.

L'anneau autour du mirador montre ensuite le vent en ce moment : vert, bon; jaune, limite; rouge, mauvais.

@beststand
Q: Quel mirador chasser ce soir?
K: quel mirador, meilleur mirador aujourd'hui, meilleur mirador ce soir, meilleur mirador demain, où m'asseoir ce soir, note des miradors, prochaines chasses, planifier ma chasse, quel mirador avec un vent du nord, vent du nord quel mirador, où aller ce soir, où aller demain, quelle cache, quelle cache ce soir, comparer mes miradors, classer mes miradors
A: Réglez d'abord les **Bons vents** de chacun de vos miradors. Ouvrez ensuite **Vent** et descendez : chaque mirador est noté pour vos six prochaines chasses, matins et soirs, et le meilleur pour la prochaine est nommé.

@pressure
Q: Où voir la pression barométrique?
K: pression, baromètre, barométrique, tendance de la pression, pression qui baisse, pression qui monte, front froid, hpa, haute pression, basse pression, tempête, la pression descend, millibars
A: Ouvrez **Vent** et descendez à **Tendance de la pression**. Vous verrez si elle monte, est stable ou baisse, de combien elle a changé en 3 et 12 heures, et un graphique.

@jlog
Q: Comment noter un chevreuil vu?
K: noter une observation, noter un chevreuil, j'ai vu un chevreuil, j'ai vu un buck, journal, carnet de chasse, inscrire, écrire, noter une chasse, récolte, j'ai vu trois biches, vu des biches, vu un mâle, vu un gros buck, biche, faon, écrire dans mon journal, garder une note, entendu un chevreuil, j'ai eu mon chevreuil
A: 1. Ouvrez **Journal** et touchez **Noter une observation**.
2. Touchez **+** pour les mâles, les biches et les faons, et ajoutez ce qu'ils faisaient.
3. Touchez **Enregistrer**.

L'endroit, le vent, la température, la pression et la lune se remplissent tout seuls. Sans réseau, la météo s'ajoute plus tard.

@jpat
Q: Comment voir les tendances de mes observations?
K: tendances, statistiques, par quel vent je vois des chevreuils, à quelle heure, analyser mes observations, mâles seulement, historique, quand je vois le plus de chevreuils, quelle lune, quel vent est meilleur, comparer mes chasses, graphique
A: Notez au moins 3 observations, puis ouvrez **Journal** et descendez à **Tendances**. Vous verrez par quels vents, à quels moments, avec quelle pression et quelle lune vous voyez des chevreuils. Vous pouvez choisir un seul mirador, ou les mâles seulement.

Notez aussi les biches et les faons. Plus vous en notez, mieux ça marche.

@jedit
Q: Comment modifier, supprimer ou exporter le journal?
K: modifier le journal, supprimer une observation, corriger une entrée, exporter le journal, excel, csv, points sur la carte, cacher les points du journal, enlever une observation, mauvaise heure, imprimer mon journal, ouvrir dans excel, enlever les chevreuils sur la carte
A: Ouvrez **Journal** et touchez une entrée, puis **Modifier** ou **Supprimer**.

En bas de l'onglet, vous pouvez exporter tout le journal pour Excel, ou désactiver **Afficher les entrées du journal sur la carte** pour cacher les points.

@blood
Q: Comment pister un chevreuil blessé?
K: piste de sang, sang, chevreuil blessé, pister, j'ai tiré un chevreuil, perdu le sang, marquer le sang, dernier sang, retrouver mon chevreuil, combien de temps attendre, recherche au sang, tiré un buck, il s'est sauvé, s'est sauvé, mal tiré, touché un chevreuil, chercher mon chevreuil, suivre le sang, plus de sang, gouttes de sang, combien de temps après le tir, blessé un chevreuil
A: 1. Ouvrez **Journal** et touchez **Commencer une piste de sang**.
2. Indiquez d'où vous avez tiré. Mettez le réticule où se tenait le chevreuil et touchez **Fixer l'endroit de l'impact**.
3. Choisissez combien de temps attendre. Gardez l'application ouverte et elle sonne à l'heure.
4. Touchez **Sang** à chaque trace trouvée, et **Perdue** là où elle s'arrête.

**Aller au dernier sang** vous y ramène. Marquez aussi le sang avec du ruban, car le GPS est précis à environ 5 à 10 m seulement.

@sos
Q: Comment fonctionne le bouton SOS?
K: sos, urgence, 911, sifflet, appeler à l'aide, secours, perdu, blessé, accident, sos sans réseau, satellite, recherche et sauvetage, est-ce que sos marche sans réseau, que fait le bouton rouge, appelle qui, si je me perds, si je me blesse, sécurité, police, siffler, faire siffler, sifflet
A: Touchez le bouton rouge **SOS**. Vous obtenez :
- Vos coordonnées en gros à lire au 911, avec un bouton d'appel
- Des textos en une touche avec votre position à vos contacts d'urgence
- Trois coups de sifflet forts, et le retour au camion

Rien n'est envoyé tant que vous ne touchez pas un bouton. Les appels et textos ont besoin de couverture cellulaire, mais le 911 peut passer par un autre fournisseur. Ce n'est pas un SOS par satellite.

@soscontacts
Q: Comment ajouter des contacts d'urgence?
K: contact d'urgence, ajouter un contact, à qui ça texte, numéro d'urgence, ajouter ma femme, ajouter un numéro, enlever un contact, numéro de ma femme, numéro de mon père, numéro pour les urgences, qui reçoit le texto, avertir ma femme, mettre un numéro
A: 1. Touchez le bouton rouge **SOS**.
2. Sous **Contacts d'urgence**, entrez un nom et un numéro, et touchez **Ajouter le contact**.

Ils restent sur votre téléphone. Quand vous en touchez un, votre app de textos s'ouvre avec votre position déjà écrite, et vous appuyez sur Envoyer.

@night
Q: Comment activer le mode nuit rouge?
K: mode nuit, écran rouge, lumière rouge, bouton œil rouge, écran trop clair, vision de nuit, mode sombre, pourquoi mon écran est rouge, tout est rouge, enlever le rouge, luminosité, éclaire ma face, éclaire mon visage, téléphone trop clair, écran devenu rouge, écran est rouge, lumière du téléphone, aveugle, tamiser
A: Touchez le **bouton œil rouge** à droite. Tout l'écran devient rouge tamisé, pour garder votre vision de nuit. Touchez encore pour revenir.

Réglez l'intensité sous **Plus › Mode nuit**.

@nightdim
Q: Comment rendre le mode nuit plus sombre ou plus clair?
K: mode nuit trop sombre, mode nuit trop clair, intensité du mode nuit, régler le rouge, je ne vois rien en mode nuit, trop rouge, trop sombre pour lire, rouge trop foncé
A: Ouvrez **Plus** et glissez **Intensité**. Baissez aussi la luminosité du téléphone.

@wpshare
Q: Comment envoyer un endroit à quelqu'un?
K: partager un repère, envoyer un repère, texter un repère, partager mon mirador, envoyer un endroit, partager ma position, envoyer à un ami, donner un endroit à mon ami, montrer à mon ami où, envoyer mon mirador, envoyer l'emplacement, partager une épingle, donner mes miradors, donner un repère, beau-frère, partager avec
A: Touchez le repère, puis **Partager**. Le texto contient son nom, ses coordonnées, un lien Google Maps et un lien pour cette application.

@shared
Q: On m'a envoyé un endroit. Comment l'ajouter?
K: ajouter un endroit partagé, on m'a envoyé un repère, reçu un repère, reçu des coordonnées, repère reçu par texto, ajouter le repère d'un ami, mon ami m'a envoyé des coordonnées, on m'a texté un repère, envoyé un repère, texté un lien google maps, reçu un lien google maps, ami m'a texté, mettre son endroit sur ma carte, reçu une position
A: 1. Copiez tout le message reçu.
2. Ouvrez **Repères** et touchez **Ajouter un endroit partagé**.
3. Touchez **Coller**, et enregistrez.

Des coordonnées seules et les liens Google Maps fonctionnent aussi.

@goto
Q: Comment aller à des coordonnées GPS?
K: chercher des coordonnées, entrer des coordonnées, taper des coordonnées, aller à des coordonnées, coller des coordonnées, recherche, chercher un endroit, loupe, lien google maps, chercher une ville, chercher une adresse, coordonnées sur facebook, entrer une position, trouver un lac, trouver un chemin, bouton de recherche, rechercher
A: Touchez **🔎** en haut à gauche, collez ou tapez les coordonnées, et touchez **Y aller**. Décimal, degrés/minutes/secondes, UTM, MGRS et liens Google Maps fonctionnent.

Les noms de villes et les adresses ne fonctionnent pas. Trouvez l'endroit dans Google Maps et collez ses coordonnées ici.

@base
Q: Comment passer de satellite à topo?
K: satellite, carte topo, changer la carte, type de carte, vue aérienne, topographique, couches, autre carte, autre fond de carte, carte normale, revenir au satellite, carte ordinaire
A: Ouvrez **Couches** et choisissez **Satellite**, **Topo** ou **Historique** en haut.

@bareleaf
Q: Comment voir des photos sans feuilles?
K: sans feuilles, photo d'hiver, photos d'hiver, imagerie d'hiver, photo d'automne, arbres nus, photo avec neige, photo du printemps, mieux voir les sentiers, trop vert, je vois pas les sentiers, carte d'hiver, voir le sol
A: Ouvrez **Couches**, touchez **Sans feuilles** et rapprochez la carte. L'application trouve la meilleure photo de la fin de l'automne, de l'hiver ou du début du printemps là où vous regardez.

L'étiquette en haut à gauche dit le jour où elle a été prise. Touchez-la pour choisir une autre date. S'il n'y en a pas, activez plutôt **Sol au laser**.

@whatsnew
Q: Quoi de neuf dans l'application?
K: quoi de neuf, nouveautés, liste des mises à jour, mises à jour de l'application, ce qui a changé, nouvelles fonctions, dernières nouveautés
A: Toutes les mises à jour sont dans cet onglet **Aide**, juste en dessous. Touchez **Mises à jour de l'application** pour ouvrir la liste.

@hist
Q: Comment voir de vieilles photos satellites?
K: imagerie historique, vieilles photos, anciennes photos, historique, années passées, date de la photo, vieilles coupes, coupes à blanc, photo plus récente, photo dépassée, les photos datent de quand, quand les photos ont été prises, photo pas à jour, nouvelle coupe pas là, voir avant, il y a des années, nouveau chemin, meilleure photo satellite
A: 1. Ouvrez **Couches** et touchez **Historique**. Il faut du réseau.
2. Glissez la barre des dates, ou touchez **Plus ancienne** et **Plus récente**. En dessous, vous voyez le jour où la photo a vraiment été prise.
3. Glissez le mélange pour comparer avant et maintenant.

Pour des photos d'hiver ou plus vieilles, touchez **Ouvrir cet endroit dans Google Earth**.

@earth
Q: Comment ouvrir un endroit dans Google Earth?
K: google earth, ouvrir dans google earth, ouvrir un repère dans google earth, voir mon repère dans google earth, voir mon mirador dans google earth, historique google earth, photos d'hiver, voir dans google earth, aller dans google earth
A: **Un repère :** touchez-le sur la carte ou dans **Repères**, puis **Ouvrir dans Google Earth**. Une épingle marque l'endroit exact.

**Ailleurs :** appuyez longuement sur la carte et touchez **Google Earth**, ou utilisez le bouton dans **Couches** pour le milieu de votre carte.

Les coordonnées sont aussi copiées. Si Google Earth s'ouvre sur son écran d'accueil, collez-les dans sa barre de recherche.

@laser
Q: C'est quoi, le Sol au laser?
K: laser, lidar, sol au laser, voir à travers les arbres, sans les arbres, sol nu, vieux chemins, sentiers cachés, ravins, laser ne s'affiche pas, vieux chemins de bois, chemins de bois, sous les arbres, sans feuilles, carte grise, relief caché, chemins forestiers
A: Il montre le sol nu, sans les arbres, à partir de relevés laser du gouvernement. On y voit les ravins, les replats, les vieux chemins et les sentiers.

Ouvrez **Couches**, activez **Sol au laser** et rapprochez la carte. Il couvre une grande partie du sud du Canada. Là où il n'y a pas de relevé, vous voyez la carte normale.

@crown
Q: Comment voir les terres de la Couronne?
K: terres de la couronne, terres publiques, terre publique, où puis-je chasser, terres du gouvernement, couronne, afficher les terres publiques, terre publique ici, c'est-tu public, public ou privé, terre à tout le monde, terres libres
A: Ouvrez **Couches**, activez **Terres de la Couronne et terres publiques**, puis rapprochez la carte. Les cartes de chaque province sont utilisées, et la ligne sous les interrupteurs dit ce qui est couvert là où vous regardez.

Les terres publiques ne sont pas toujours ouvertes à la chasse : vérifiez aussi **Parcs, aires fauniques et zones fermées à la chasse**.

@crowncol
Q: Comment changer la couleur des terres de la Couronne?
K: couleur des terres de la couronne, transparence, terres trop foncées, changer la couleur de la couronne, voir à travers les terres, je vois pas la photo sous les terres, éclaircir la couronne, trop de couleur
A: Activez **Terres de la Couronne et terres publiques** dans **Couches**. Les couleurs et le curseur **Transparence des terres de la Couronne** apparaissent juste en dessous. **Couleurs standard** remet les couleurs d'origine.

@legend
Q: Que veulent dire les couleurs des terres?
K: légende, couleurs des terres, que veut dire le vert, que veut dire le rouge, zone rouge, zone verte, couleurs sur la carte, c'est quoi la zone verte, c'est quoi la zone rouge, partie colorée, hachures, rayures
A: Ouvrez **Couches** et touchez **Légende des couches des terres**. Elle donne les couleurs de la province que vous regardez. Les zones fermées à la chasse sont en rouge.

@wild
Q: Comment voir les parcs et les zones fermées à la chasse?
K: parcs, parc, aire faunique, réserve faunique, sanctuaire, fermé à la chasse, chasse interdite, zone protégée, zec, refuge, puis-je chasser ici, est-ce permis de chasser ici, permis de chasser dans le parc, parc national, défendu de chasser, zone interdite, est-ce ouvert à la chasse
A: Ouvrez **Couches** et activez **Parcs, aires fauniques et zones fermées à la chasse**. Les zones fermées sont en rouge.

Pour vérifier un endroit, appuyez longuement dessus et touchez **À qui est ce terrain?** Le guide de chasse de votre province a le dernier mot.

@fn
Q: Comment voir les réserves des Premières Nations?
K: premières nations, première nation, réserve, réserves, autochtone, terres autochtones, réserve indienne, terres des premières nations
A: Ouvrez **Couches** et activez **Réserves et terres des Premières Nations**. Rapprochez la carte pour voir les limites.

@prop
Q: Comment voir les limites de propriété?
K: limites de propriété, limite de terrain, lignes de lot, lots, parcelles, cadastre, pid, bornes, terrain privé, lignes jaunes, où finit mon terrain, ligne du voisin, terrain du voisin, limite de mon lot, clôture, bornage, mon terrain, plan de cadastre
A: Ouvrez **Couches**, activez **Limites de propriété et numéros PID** et rapprochez beaucoup la carte.

Elles s'affichent en Nouvelle-Écosse, au Nouveau-Brunswick, à l'Î.-P.-É. et en C.-B. Les autres provinces, dont le Québec, ne les publient pas gratuitement. C'est à titre indicatif, pas un arpentage légal.

@owner
Q: Comment savoir à qui est le terrain?
K: à qui est ce terrain, propriétaire, nom du propriétaire, à qui appartient, permission, terrain privé, superficie du lot, c'est à qui, à qui demander la permission, trouver le propriétaire, public ou privé, terre privée
A: Appuyez longuement sur l'endroit et touchez **À qui est ce terrain?** Vous saurez si c'est une terre de la Couronne, un parc, une aire faunique ou une terre des Premières Nations. Là où il y a des limites de propriété, vous avez aussi le PID et la superficie.

Les noms des propriétaires ne sont pas gratuits, alors l'application dit où chercher. Obtenez la permission avant de chasser.

@labels
Q: Comment afficher les chemins et les noms de lieux?
K: chemins, routes, noms de lieux, noms des villes, noms des lacs, afficher les routes, ombrage, sentiers, étiquettes, nom du chemin, nom du lac, nom de la rivière, voir les villages, pas de noms sur la carte, enlever les noms, enlever les noms sur la carte, cacher les noms
A: Ouvrez **Couches** et regardez sous **Superpositions**. Activez **Chemins**, **Noms de lieux et frontières** ou **Ombrage du relief (montre crêtes et coulées)**.

@measure
Q: Comment mesurer une distance ou une superficie?
K: mesurer, mesure, distance entre, acres, hectares, superficie, règle, grandeur du champ, combien de mètres, distance de tir, combien d'acres, combien d'acres fait ce champ, grandeur de la coupe, distance entre deux points, longueur, largeur, combien de pieds entre
A: Ouvrez **Plus** et touchez **Mesurer une distance ou une superficie**. Touchez des points sur la carte et la distance s'additionne. Avec trois points ou plus, vous avez aussi la superficie en acres et en hectares.

Touchez **Enregistrer comme zone** pour la garder, ou **Terminé** pour finir.

@area
Q: Comment tracer une zone sur la carte?
K: tracer, dessiner, dessiner une zone, tracer une ligne, contour, délimiter, colorer une zone, dessiner mon terrain, mes zones, polygone, colorer mon secteur, entourer, encercler, tracer mon terrain, tracer un chemin, délimiter mon terrain, cercle autour, faire un cercle, faire le tour, marais
A: 1. Ouvrez **Repères** et touchez **Tracer une zone ou une ligne**.
2. Touchez les coins un à un, ou passez à **Dessiner** et tracez avec un doigt. Glissez un coin pour le déplacer.
3. Touchez **Enregistrer**, donnez-lui un nom et choisissez les couleurs.

@areaedit
Q: Comment modifier ou supprimer une zone?
K: modifier une zone, supprimer une zone, effacer mon dessin, enlever une ligne, changer la couleur de la zone, modifier la forme, cacher une zone, ôter le dessin, enlever la forme, bouger un coin, renommer ma zone
A: Touchez son contour sur la carte, ou trouvez-la dans **Repères**. Vous pouvez changer le nom et les couleurs, toucher **Modifier la forme** pour bouger les coins, ou **Supprimer**.

@units
Q: Comment passer en verges, pieds ou milles?
K: unités, métrique, impérial, verges, pieds, milles, kilomètres, mètres, fahrenheit, celsius, changer les unités, nœuds, vent en km/h, vent en milles, en verges, en pieds, en mètres, pourquoi en milles, degrés celsius
A: Ouvrez **Plus** et descendez à **Unités**. Touchez **Tout métrique** ou **Tout impérial**, ou réglez séparément la distance, l'altitude, la vitesse et la température.

@lang
Q: Comment changer la langue?
K: langue, anglais, français, changer en anglais, mettre en français, english, en anglais, c'est en anglais, pourquoi en anglais, avoir en français, mauvaise langue
A: Ouvrez **Plus**, descendez à **Langue**, et choisissez **English** ou **Français**. Sur **Auto (téléphone)**, l'application suit votre téléphone.

L'application existe en français et en anglais seulement.

@backup
Q: Comment sauvegarder mes repères?
K: sauvegarde, sauvegarder, copie de sécurité, ne pas perdre mes repères, icloud, protéger mes données, tout sauvegarder, si je perds mon téléphone, si mon téléphone brise, garder une copie, sauver mes repères, pas perdre mes miradors
A: Ouvrez **Plus**, descendez à **Sauvegarde et exportation**, et touchez **Tout sauvegarder**. Gardez le fichier dans Fichiers, iCloud Drive ou Google Drive, ou envoyez-le-vous par courriel.

Il contient vos réglages, repères, traces, zones, journal et contacts d'urgence. Faites-le de temps en temps, car tout est sur ce téléphone seulement.

@newphone
Q: Comment tout transférer sur un nouveau téléphone?
K: nouveau téléphone, changer de téléphone, transférer, restaurer, restaurer une sauvegarde, déplacer mes repères, autre téléphone, j'ai cassé mon téléphone, téléphone brisé, j'en ai un autre, téléphone neuf, changer de cellulaire, vieux téléphone au nouveau, passer à iphone
A: 1. Sur l'ancien : **Plus › Tout sauvegarder**, et envoyez-vous le fichier.
2. Sur le nouveau, ajoutez l'application à l'écran d'accueil et ouvrez-la à partir de là.
3. Touchez **Plus › Restaurer une sauvegarde** et choisissez le fichier.
4. Entrez votre code d'accès de nouveau. La sauvegarde ne le contient pas.

Enregistrez aussi vos cartes hors ligne de nouveau.

@lost
Q: Mes repères ont disparu
K: repères disparus, perdu mes repères, repères perdus, données perdues, tout a disparu, mes traces ont disparu, plus rien, mes réglages ont disparu, où sont passés mes repères, effacé l'icône, effacé l'app, je vois plus mes repères, je vois plus mes miradors, liste vide, rien d'enregistré
A: Vérifiez comment vous avez ouvert l'application. L'icône de l'écran d'accueil et l'onglet Safari gardent des copies **séparées** : les repères faits dans l'un ne se voient pas dans l'autre. Essayez l'autre.

S'ils sont du mauvais côté, touchez **Plus › Tout sauvegarder** là, puis **Restaurer une sauvegarde** dans l'autre.

Si l'icône a été enlevée ou les données du navigateur effacées, seul un fichier de sauvegarde peut les ramener.

@wheresaved
Q: Où sont enregistrées mes choses?
K: où c'est enregistré, où sont mes données, nuage, compte, connexion, mot de passe, s'inscrire, enregistrement automatique, besoin d'un compte, s'enregistrer, courriel, inscription, dans le nuage, comment sauvegarder, serveur
A: Tout est enregistré sur ce téléphone, dès que vous faites un changement. Il n'y a ni compte, ni connexion, ni copie dans le nuage.

Ouvrez toujours l'application à partir de son icône, et faites une sauvegarde de temps en temps.

@privacy
Q: Est-ce que quelqu'un peut voir mes endroits?
K: vie privée, confidentialité, privé, qui peut voir, sam peut voir mes repères, endroits secrets, partager mes données, est-ce que je suis suivi, sécuritaire, voir mes miradors, qui voit mes endroits, se faire voler ma place, garder secret, me surveille, garde-chasse
A: Non. Vos repères, traces et journal restent sur votre téléphone. Personne ne les voit à moins que vous en partagiez un, et ça comprend Sam.

Comme toute app de cartes, elle demande aux services de cartes et de météo le secteur que vous regardez.

@buddies
Q: Puis-je voir où sont mes amis de chasse?
K: voir mon ami, suivre un partenaire, position de mes amis, voir les autres chasseurs, partenaire de chasse, position en direct, chasse en groupe, voir mon fils, voir ma femme, voir quelqu'un sur la carte, suivre quelqu'un, ma femme peut me voir, voir où est mon ami, voir mon chum, suivre mon fils, partage de position, voir les autres
A: Non, l'application ne montre pas les autres et ne partage pas votre position en direct. Vous pouvez leur texter un endroit : touchez un repère, puis **Partager**.

@sync
Q: Puis-je l'utiliser sur deux appareils ou un ordinateur?
K: deux téléphones, synchroniser, ipad, tablette, ordinateur, portable, deuxième téléphone, autre appareil, mêmes repères sur les deux, sur mon ordinateur, sur mon ipad, grand écran, deux appareils, deux cellulaires, mon autre téléphone
A: Oui, ouvrez le même lien sur chacun. Chaque appareil garde ses propres repères et traces, sans synchronisation.

Pour les copier, faites **Plus › Tout sauvegarder** sur l'un et **Restaurer une sauvegarde** sur l'autre. Les 7 jours et le code d'accès sont aussi séparés sur chacun.

@export
Q: Comment exporter vers Google Earth ou un autre GPS?
K: exporter, exportation, gpx, kmz, kml, garmin, envoyer vers google earth, exporter mes repères, exporter mes traces, autre app, mettre dans mon garmin, envoyer à mon gps, sortir mes repères, télécharger mes repères, transférer dans google earth
A: Ouvrez **Plus** et descendez à **Sauvegarde et exportation**.
- **Exporter en KMZ** s'ouvre dans Google Earth, avec vos zones aussi.
- **Exporter en GPX** s'ouvre dans Garmin et la plupart des apps GPS.

Pour une seule trace, ouvrez-la sous **Trace** et choisissez là.

@import
Q: Comment importer des repères d'une autre app?
K: importer, importer un gpx, importer mes repères, importer de garmin, importer de onx, ouvrir un fichier gpx, importer un kmz, j'ai un gpx, fichier gpx, repères de mon vieux gps, charger mes repères, ajouter un fichier, vieille app
A: Exportez d'abord un fichier **GPX** de l'autre app. Ouvrez ensuite **Plus**, descendez à **Sauvegarde et exportation**, touchez **Importer un GPX** et choisissez le fichier.

Le GPX fonctionne, pas le KMZ. Pour un seul endroit, utilisez **Repères › Ajouter un endroit partagé**.

@delall
Q: Comment tout effacer et recommencer?
K: tout effacer, tout supprimer, recommencer à zéro, réinitialiser, supprimer toutes mes données, supprimer tous les repères, réglages par défaut, désinstaller, effacer l'application, repartir à neuf, enlever l'application, remettre les réglages
A: Ouvrez **Plus** et descendez.
- **Réinitialiser les réglages** remet seulement les réglages d'origine.
- **Supprimer toutes mes données** efface vos repères, traces et le reste. C'est définitif, alors touchez d'abord **Tout sauvegarder**.

@battery
Q: Comment ménager la batterie?
K: batterie, pile, batterie se vide, économiser la batterie, autonomie, téléphone chauffe, recharge, la pile dure pas longtemps, dure pas longtemps, téléphone meurt, plus de batterie, mange la batterie, téléphone froid, pile à terre
A: - Baissez la luminosité du téléphone, ou utilisez le mode nuit rouge.
- Coupez les traits qui bougent : **Thermiques › Éteint**.
- Avec votre secteur enregistré, mettez le téléphone en mode avion. Le GPS fonctionne encore sur la plupart des téléphones.
- Au mirador, verrouillez le téléphone. Seul l'enregistrement d'une trace a besoin de l'écran allumé.

Gardez-le au chaud dans une poche intérieure, et apportez une batterie externe.

@awake
Q: Comment empêcher l'écran de s'éteindre?
K: écran s'éteint, garder l'écran allumé, écran devient noir, écran se verrouille, mise en veille, l'écran s'éteint tout le temps, l'écran s'éteint tout seul, écran éteint, écran ferme, écran se ferme, écran se barre, téléphone se barre, reste allumé
A: Ouvrez **Plus** et activez **Garder l'écran allumé quand l'application est ouverte**. S'il s'éteint encore sur iPhone, désactivez le mode économie d'énergie.

@autogps
Q: Le GPS peut-il démarrer tout seul?
K: démarrer le gps automatiquement, démarrage automatique, sauter l'écran de départ, gps chaque fois, ouvrir directement la carte, demande chaque fois, aller directement à la carte, peser sur démarrer chaque fois
A: Oui. Ouvrez **Plus** et activez **Démarrer le GPS automatiquement à l'ouverture (sauter l'écran de départ)**.

@update
Q: Comment avoir la dernière version?
K: mise à jour, mettre à jour l'application, nouvelle version, dernière version, recharger, je n'ai pas ce bouton, bouton manquant, vieille version, fonction manquante, bouton pas là, mon ami a un bouton, je vois pas le bouton, à jour
A: Ouvrez l'application avec du réseau. Si une barre dit **L'application a été mise à jour**, touchez **Recharger**.

Pas de barre? Fermez complètement l'application et rouvrez-la, une deuxième fois s'il manque encore quelque chose. La mise à jour garde vos repères, vos réglages et votre code.

@slow
Q: La carte est vide, floue ou lente
K: lent, lente, fige, gèle, carte vide, carte ne charge pas, flou, floue, écran noir, carte grise, plante, bogue, ne fonctionne pas, application ne marche pas, écran blanc, problème, brisé, carte blanche, plus de carte, carte disparue, carrés manquants, prend du temps, long à ouvrir, saccade, ferme toute seule, ça bogue, erreur, marche plus, marche pas bien, ouvre pas, ça tourne
A: 1. **Vide ou floue :** vous n'avez peut-être pas de réseau ni de carte enregistrée à cet endroit. Éloignez un peu la carte, ou enregistrez le secteur la prochaine fois.
2. **Lente :** désactivez les couches inutiles, comme **Sol au laser** et les limites de propriété, et mettez **Thermiques** à **Éteint**.
3. Fermez complètement l'application et rouvrez-la avec du réseau.

Vos repères sont en sécurité. Si ça continue, écrivez à Sam sur FB en disant quel téléphone vous avez.

@storage
Q: On me dit que le stockage est plein
K: stockage plein, espace insuffisant, plus d'espace, mémoire pleine, téléphone plein, combien d'espace, peux pas enregistrer, veut pas enregistrer, combien de repères, limite
A: Faites d'abord une sauvegarde : **Plus › Tout sauvegarder**. Ensuite :
- Supprimez les cartes hors ligne inutiles sous **Couches › Cartes hors ligne**. Ce sont elles qui prennent le plus de place.
- Exportez et supprimez de vieilles traces.

@friends
Q: Comment partager l'application avec un ami?
K: partager l'application, envoyer l'application, inviter, lien de l'application, donner l'application, envoyer le lien, recommander, envoyer l'app, envoyer l'app à un ami, partager l'app, avoir le lien, c'est quoi le lien, adresse du site, code qr, mon ami veut l'app, mon chum veut l'app, passer l'app
A: Ouvrez **Aide** et touchez **Copier l'invitation**. Le lien et les étapes d'installation sont copiés, prêts à coller dans un texto ou un message Facebook.

@videos
Q: Y a-t-il des vidéos?
K: vidéo, vidéos, youtube, regarder, démonstration, guide vidéo, regarder comment, voir une vidéo, démo
A: Oui, en anglais. Elles sont dans cet onglet **Aide**, juste en dessous. **Full Guide** montre chaque fonction, étape par étape.

@store
Q: Est-elle dans l'App Store?
K: app store, google play, play store, trouver dans l'app store, vraie application, trouver dans le store, itunes, apk
A: Non. C'est une app Web : vous l'ajoutez à votre écran d'accueil directement à partir du lien. Elle se met à jour toute seule, sans rien télécharger d'un magasin.

@regs
Q: Quelles sont les saisons et les règles de chasse?
K: saison de chasse, dates de chasse, règlements, règles, limite de prise, permis, étiquette, zones de chasse, quand ouvre la saison, chasse le dimanche, quand ouvre la chasse, ouverture de la chasse, quand commence la chasse, date de la chasse, combien de chevreuils, acheter un permis, prix du permis, chasse à l'arc quand, cours de chasse, est-ce légal, calibre
A: L'application n'a pas les dates de saison, les zones, les permis ni les limites de prise. Consultez le guide de chasse de votre province.

Elle a les heures légales sous **Lune**, et les zones fermées à la chasse sous **Couches**.

@cams
Q: Fonctionne-t-elle avec mes caméras de chasse?
K: caméra de chasse, caméra, caméras, photos de caméra, caméra cellulaire, spypoint, tactacam, connecter une caméra, photos de ma caméra, carte sd, alertes de caméra, brancher ma caméra
A: Elle ne se connecte pas aux caméras. Vous pouvez marquer chacune : touchez le bouton épingle, choisissez **Caméra de chasse**, et mettez les réglages ou la dernière visite dans les notes. Notez ce qu'elle voit dans le **Journal**.

@species
Q: Puis-je l'utiliser pour l'orignal ou d'autres gibiers?
K: orignal, dindon, ours, coyote, canard, canards, lièvre, autre gibier, autres animaux, perdrix, pêche, arc, arbalète, carabine, chasse au canard, chasse à l'ours, chasse au dindon, caribou, juste pour le chevreuil, trappe, collets, randonnée, motoneige
A: Oui pour la carte, le vent, les thermiques, les traces, les repères, les terres et le SOS. Ils servent à toutes les chasses.

L'outil du mirador, les comptes du journal et la piste de sang sont faits pour le chevreuil. L'outil du mirador a des réglages pour l'arc, l'arbalète et l'arme à feu.

@where
Q: Où l'application fonctionne-t-elle?
K: quelles provinces, fonctionne au québec, états-unis, hors du canada, en ontario, autres pays, partout au canada, couverture, au nouveau-brunswick, marche au québec, en nouvelle-écosse, en gaspésie, dans ma province, aux états
A: La carte, le GPS, le vent, les thermiques, le solunaire et les traces fonctionnent partout.

Les couches des terres et le sol au laser sont pour le Canada seulement. Ce que vous voyez dépend de ce que chaque province publie.

@contact
Q: Comment joindre Sam?
K: contacter sam, joindre sam, parler à quelqu'un, qui a fait l'application, signaler un problème, numéro de téléphone, soutien, service à la clientèle, suggestion, commentaire, une vraie personne, appeler sam, courriel, courriel de sam, numéro de sam, parler à une personne, idée pour l'app, remboursement, encore besoin d'aide, quelque chose ne va pas, qui a fait ça, qui a bâti ça, qui est en arrière de ça
A: Écrivez-lui sur FB. Si quelque chose ne fonctionne pas, dites quel téléphone vous avez et ce que vous faisiez. Une capture d'écran aide.

@bot
Q: À qui est-ce que je parle?
K: es-tu un robot, intelligence artificielle, es-tu humain, qui es-tu, qui êtes-vous, chatgpt, que peux-tu faire, quoi demander, robot, c'est-tu une ia, est-ce une vraie personne, êtes-vous sam, ton nom
A: Je suis l'aide intégrée de l'application, pas une personne ni une vraie IA. Je relie votre question au guide de l'application, alors je ne connais que cette application.

Je fonctionne sans réseau, et vos questions restent sur votre téléphone.

@hi
Q: Bonjour
K: bonjour, salut, allo, bonsoir, hello, hi
A: Bonjour! Demandez-moi comment faire quelque chose, par exemple « comment enregistrer une carte sans réseau? »

@thanks
Q: Merci
K: merci, merci beaucoup, super, parfait, génial, ça marche, compris, ok
A: De rien. Bonne chasse!`;

/* ---------- finding the answer ---------- */
const STOP = {
  en: 'a an the i im ive id me my mine we our you your yours it its is am are was were be been being do does did doing done to of in on at for from with by and or but so if then than there here this that these those what whats which who how hows when where why can could would should will wont shall may might must have has had having please tell about just some any thing things get got go going want wanted wanna gonna need use using used way one ones im really actually also too very much hey hi come comes make makes making say says said someone guy still every each only again know dont dosent dosnt doesnt cant wont isnt aint not no',
  fr: 'mettre met mets mis un une le la les l de des du d au aux je j me m mon ma mes moi tu te t ton ta tes vous votre vos nous notre nos il elle ils elles on ce c cet cette ces ca cela est es suis sont etre ete ai as a ont avoir avais fait faire fais faut et ou mais donc si pour par avec dans sur en y qu que qui quoi quel quelle quels quelles comment quand pourquoi peux peut puis pouvez peuvent pouvoir veux veut voulez dois doit s se sa son ses svp plait dire dit chose choses bien tres plus ne n pas encore toujours chaque seulement'
};
// words that mean the same thing here: every word in a group counts as the first one
const SAME = {
  en: ['delete remove erase trash scrap', 'waypoint pin marker wp waypoints', 'signal service reception internet wifi lte cellular', 'photo picture pic image imagery', 'colour color', 'centre center recentre recenter', 'metre meter', 'kilometre kilometer km', 'smell scent odour odor stink sniff', 'camera cam trailcam', 'owner own owned', 'elevation altitude', 'buddy friend pal partner', 'truck vehicle car', 'start begin', 'edit modify', 'rename relabel', 'buck bucks', 'picture photograph', 'hide disappear', 'satellite sat', 'apple apples corn feed', 'stand treestand blind treestands', 'dark darker', 'bright brighter', 'arrow arrows', 'forecast prediction', 'screen display', 'broken busticated'],
  fr: ['supprimer effacer enlever retirer oter', 'repere epingle waypoint marqueur point', 'reseau signal service reception internet wifi', 'photo image imagerie', 'odeur senteur sentir sentent', 'camera cameras', 'chevreuil cerf buck chevreuils', 'mirador stand cache miradors affut', 'camion vehicule auto char pickup', 'ami chum partenaire', 'modifier changer editer', 'demarrer commencer debuter', 'chemin route', 'telephone cellulaire cell', 'altitude elevation', 'batterie pile', 'meteo temps', 'appat appats bait', 'marquer placer', 'afficher voir montrer']
};
// asking to take something away: delete, hide, stop, turn off
const OFF = {
  en: /\b(delete|deleting|remove|erase|clear|hide|get(ting)? rid|stop|quit|turn(ing)? off|turn it off|shut off|cancel|end|less|too (much|many)|trash|scrap)\b/,
  fr: /\b(supprimer|supprime|effacer|efface|enlever|enleve|cacher|cache|masquer|arreter|arrete|desactiver|eteindre|annuler|retirer|trop de)\b/
};
const deacc = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
const stemEn = w => {
  if (/^park(ed|ing)$/.test(w)) return 'parkt'; // where the truck is, not a provincial park
  if (w.length < 4 || /\d/.test(w)) return w;
  let s = w.replace(/ies$/, 'y').replace(/(ss|sh|ch|x|z)es$/, '$1').replace(/([^su])s$/, '$1');
  if (s.length > 5) s = s.replace(/ing$/, ''); if (s.length > 4) s = s.replace(/ed$/, '');
  if (s.length > 3) s = s.replace(/([bdgmnprt])\1$/, '$1').replace(/e$/, '');
  return s;
};
const stemFr = w => {
  if (w.length < 4 || /\d/.test(w)) return w;
  const s = w.replace(/(ements?|ations?|antes?|ants?|erai|aient|ait)$/, '').replace(/(ees|ee|er|ez|es|e|s|x)$/, '');
  return s.length >= 3 ? s : w;
};
function makeBrain(lang, entries) {
  const stem = lang === 'fr' ? stemFr : stemEn, stop = new Set(STOP[lang].split(' ')), same = new Map();
  for (const g of SAME[lang]) { const w = g.split(' '); for (const x of w) if (!same.has(stem(x))) same.set(stem(x), stem(w[0])); }
  const raw = s => { s = deacc(String(s).toLowerCase()).replace(/[’`´]/g, "'"); s = lang === 'fr' ? s.replace(/'/g, ' ') : s.replace(/'/g, ''); return s.replace(/(\d)[-\s]?d\b/g, '$1d').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean); };
  const canon = w => { const s = stem(w); return same.get(s) || s; };
  const toks = s => raw(s).filter(w => !stop.has(w)).map(canon);
  const df = new Map(), docs = entries.map(e => {
    const w = new Map(), add = (t, x) => w.set(t, Math.max(w.get(t) || 0, x));
    for (const t of toks(e.a.replace(/%[A-Z]+%/g, ' '))) add(t, 0.45);
    const phr = e.k.split(',').map(p => p.trim()).filter(Boolean).map(p => { const t = [...new Set(toks(p))]; const n = raw(p).length; t.k = t.length > 1 || n === 1 ? 1 : n === 2 ? 0.8 : 0.55; return t; }).filter(p => p.length);
    for (const p of phr) for (const t of p) add(t, p.length === 1 ? 1.15 : 1);
    const ti = [...new Set(toks(e.q))]; for (const t of ti) add(t, 1.1); phr.push(ti);
    for (const t of w.keys()) if (w.get(t) >= 1) df.set(t, (df.get(t) || 0) + 1);
    return { e, w, phr, ti, off: OFF[lang].test(deacc(e.q.toLowerCase())), rawP: [...e.k.split(','), e.q].map(p => raw(p).join(' ')).filter(Boolean) };
  });
  const N = docs.length, vocab = [...new Set(docs.flatMap(d => [...d.w.keys()]))], known = new Set(vocab);
  const idf = t => Math.log(1 + N / (0.7 + (df.get(t) || 0.3)));
  const lev = (a, b, max) => { // letters added, dropped, changed or swapped
    if (Math.abs(a.length - b.length) > max) return 9; let p2 = null, p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const c = [i]; let lo = i; for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1); lo = Math.min(lo, c[j]); } if (lo > max) return 9; p2 = p; p = c; }
    return p[b.length];
  };
  const fix = t => { // a typing mistake: the closest word the guide knows
    if (known.has(t) || t.length < 4 || /\d/.test(t)) return t; const max = t.length > 6 ? 2 : 1; let best = null, bd = 9;
    for (const v of vocab) { if (v.length < 3 || /\d/.test(v)) continue; const d = lev(t, v, max) + (v[0] === t[0] ? 0 : 0.6); if (d < bd || (d === bd && (df.get(v) || 0) > (df.get(best) || 0))) { bd = d; best = v; } }
    return best && bd <= max + 0.0 ? best : t;
  };
  const refer = lang === 'fr' ? /\b(ca|cela|celui|celle|ceux|celles|la|le|les|en)\b/ : /\b(it|its|that|this|them|they|those|one|ones|these)\b/;
  return {
    toks, docs,
    find(q, last) {
      const qr = raw(q), qs = ` ${qr.join(' ')} `, off = OFF[lang].test(qs); let qt = [...new Set(toks(q).map(fix))], W = new Map(qt.map(t => [t, 1]));
      if (!qt.length) { qt = [...new Set(qr.map(canon))]; W = new Map(qt.map(t => [t, known.has(t) ? 1 : 0.3])); }
      const d0 = last && docs.find(d => d.e.id === last); // "how do I delete it?" is about the last answer
      if (d0 && qt.length <= 2 && refer.test(qr.join(' '))) for (const t of d0.ti) if (!W.has(t) && idf(t) > 1) W.set(t, 0.45);
      let tot = 0; for (const [t, x] of W) tot += x * (known.has(t) ? idf(t) : 4.5);
      const out = docs.map(d => {
        let s = 0, c = 0; for (const [t, x] of W) { const w = d.w.get(t); if (w) { s += x * w * idf(t); if (w >= 1) c += x * idf(t); else c += 0.4 * x * idf(t); } }
        let pb = 0; for (const p of d.phr) { let m = 0, all = 0; for (const t of p) { const i = idf(t); all += i; if (W.has(t)) m += i * W.get(t); } if (!all) continue; const part = m / all, cov = m / tot; pb = Math.max(pb, part * part * cov * (p.k || 1)); }
        let rb = 0; for (const p of d.rawP) { if (qs === ` ${p} `) rb = 1.6; else if (p.includes(' ') && qs.includes(` ${p} `)) rb = Math.max(rb, p.length / (qs.length - 2)); } // the same words in the same order
        return { id: d.e.id, s: ((s / tot) * 0.55 + pb * 0.75 + rb * 0.7) * (off === d.off ? 1 : off ? 0.72 : 0.85) * (0.5 + 0.5 * Math.min(1, c / tot)), c: c / tot, x: rb > 1 };
      }).sort((a, b) => b.s - a.s);
      const a = out[0], kn = [...W].filter(([t, x]) => x === 1 && known.has(t)), un = [...W].filter(([t, x]) => x === 1 && !known.has(t)).length;
      let sure = a.x || (a.s >= 0.5 && a.c >= 0.6) ? 2 : a.s >= 0.31 && a.c >= 0.45 ? 1 : 0; // 2: answer it, 1: answer, but offer others, 0: only offer the closest
      // a long story with words the guide doesn't use: go by the words it does know, and offer it as the closest
      if (!sure && un && kn.length >= 2 && kn.length >= un) { const k2 = kn.reduce((n, [t]) => n + idf(t), 0), d = docs.find(x => x.e.id === a.id), m = kn.filter(([t]) => (d.w.get(t) || 0) >= 1); if (m.length >= 2 && m.reduce((n, [t]) => n + idf(t), 0) / k2 >= 0.6) sure = 1; }
      return { hits: out, sure, words: qt };
    }
  };
}
const EMERG = {
  en: /\b(9-?1-?1|emergency|mayday|heart attack|chest pain|bleeding out|cant breathe|not breathing|broke(n)? (my |his |her |a )?(leg|ankle|arm|hip|back)|hypothermia|unconscious|overdose|snake ?bite|(i ?a?m|we ?a?re|im|were|got|hes|shes|is|are) (really |so |badly |all |a bit )*(lost|hurt|injured|stuck|stranded|bleeding|freezing|dying)|(fell|fallen) (from|out|through|off|in|and|down)|(hes|shes|he|she|buddy|friend|dad|brother|son|wife|husband|partner) (is |was )?(not|isnt|wont|stopped) (moving|breathing|responding|wake up|waking up)|collapsed|passed out|dont know where i am|cant find my way (out|back)|(shot|cut|stabbed) (myself|my (hand|leg|foot|arm)|me|someone|somebody)|need (help|rescue)( now)?$|help me$|save me)\b/,
  fr: /\b(9-?1-?1|urgence|crise cardiaque|mal a la poitrine|je saigne|respire (pas|plus)|casse (la|le|une?|mon|ma) (jambe|cheville|bras|hanche)|hypothermie|inconscient|(suis|sommes|est|sont|me suis|s ?est) (vraiment |tres )?(perdue?s?|blessee?s?|coincee?s?|en danger|gelee?s?)|tombee? (de|du|dans|a|et)|(bouge|repond) (pas|plus)$|tire (dans )?(ma|mon|le pied|la jambe)|besoin d ?(aide|secours)$|aidez[- ]moi$|au secours)\b/
};
function emergency(lang, q) {
  const s = deacc(q.toLowerCase()).replace(/['’]/g, lang === 'fr' ? ' ' : '').replace(/[^a-z0-9 -]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!EMERG[lang].test(s)) return false;
  // "I lost my waypoints", "how does the emergency screen work" and "stuck on the start screen" are ordinary questions
  if (lang === 'en') return !/\b(contact|contacts|button|screen|how (do|does|to|can)|waypoints?|pins?|tracks?|code|app|map|download|loading|deer|buck|blood trail|stand finder|number)\b/.test(s) || /\b(bleeding|broke|unconscious|chest pain|not breathing)\b/.test(s) && !/\b(deer|buck)\b/.test(s);
  return !/\b(contacts?|bouton|ecran|comment|reperes?|traces?|code|application|carte|telechargement|chevreuil|numero)\b/.test(s);
}
function parseHelp(txt) {
  return txt.split(/\n(?=@)/).map(b => b.trim()).filter(Boolean).map(b => {
    const [h, ...r] = b.split('\n'), [id, go = '', rel = ''] = h.slice(1).split('|').map(x => x.trim()), body = r.join('\n');
    return { id, go, rel: rel.split(',').map(x => x.trim()).filter(Boolean), q: body.match(/^Q: (.*)$/m)[1], k: body.match(/^K: (.*)$/m)[1], a: body.slice(body.search(/^A: /m) + 3).trim() };
  });
}

/* ---------- the chat box in the Help tab ---------- */
const CSS = `
.hAsk{background:var(--pn2);border:1px solid var(--ln);border-radius:16px;padding:12px;margin:0 0 6px}
.hAsk form{display:flex;gap:8px;margin:0}
.hAsk form input{flex:1 1 0;background:#0c120d}
.hAsk .hint{margin:8px 2px 0}
.hChips{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0 0}
.hChips button{min-height:38px;padding:7px 12px;border-radius:999px;background:#243226;border:1px solid var(--ln);font-size:13.5px;font-weight:600;text-align:left;line-height:1.2}
.hYou{margin:12px 0 0 auto;width:fit-content;max-width:88%;background:#2f4433;border-radius:14px 14px 4px 14px;padding:8px 12px;font-size:14.5px;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text}
.hAns{margin:10px 0 0;background:#0f1610;border:1px solid var(--ln);border-radius:4px 14px 14px 14px;padding:11px 13px;-webkit-user-select:text;user-select:text}
.hAns.em{background:#2a0f0c;border-color:#8a2a22}
.hAns>b.t{display:block;font-size:15.5px;margin-bottom:5px}
.hAns .lead{color:var(--mute);font-size:13px;margin:0 0 4px}
.hAns p{margin:7px 0;line-height:1.42}
.hAns ul,.hAns ol{margin:7px 0;padding-left:21px}.hAns li{margin:5px 0;line-height:1.4}
.hAns .row{margin:10px 0 2px}
.hAns .also{color:var(--mute);font-size:12.5px;margin:12px 0 -4px}
.hOld summary{padding:10px 2px 0}
@keyframes hPulse{0%,100%{outline-color:var(--acc)}50%{outline-color:rgba(255,107,26,.15)}}
.hPulse{outline:3px solid var(--acc)!important;outline-offset:3px;border-radius:12px;animation:hPulse .8s ease-in-out 5}
.fab.hPulse,#compass.hPulse{border-radius:50%}.chip.hPulse,#windHud.hPulse{border-radius:999px}`;
const TX = {
  en: { h: 'Ask how to do something', ph: 'How do I…', go: 'Ask', hint: "Ask anything about using the app. Works with no signal.", show: '👉 Show me', maybe: 'This looks closest:', also: 'You might also want', or: 'Not that? Try one of these', none: "I don't have an answer for that. I only know how this app works. Try a few plain words, like \"delete a pin\".", near: 'The closest I have', old: n => `Earlier questions (${n})`,
    em: 'If this is an emergency, call 911 now.', em2: "Stop where you are if it's safe to. The SOS screen shows your coordinates to read out, and can text your location to your contacts.", call: '📞 Call 911', sos: '🆘 Open the SOS screen', notEm: 'Not an emergency?',
    find: '🎯 Open the stand finder', goto: '🔎 Open the search box', meas: 'Start measuring', sosDo: '🆘 Open the SOS screen' },
  fr: { h: 'Demandez comment faire', ph: 'Comment…', go: 'Demander', hint: "Posez vos questions sur l'application. Fonctionne sans réseau.", show: '👉 Montrez-moi', maybe: 'Ceci semble le plus proche :', also: 'Peut aussi vous servir', or: 'Pas ça? Essayez plutôt', none: "Je n'ai pas de réponse à ça. Je connais seulement cette application. Essayez quelques mots simples, comme « supprimer un repère ».", near: "Ce que j'ai de plus proche", old: n => `Questions précédentes (${n})`,
    em: "Si c'est une urgence, appelez le 911 maintenant.", em2: "Restez où vous êtes si c'est sécuritaire. L'écran SOS montre vos coordonnées à lire, et peut texter votre position à vos contacts.", call: '📞 Appeler le 911', sos: "🆘 Ouvrir l'écran SOS", notEm: 'Pas une urgence?',
    find: "🎯 Ouvrir l'outil", goto: '🔎 Ouvrir la recherche', meas: 'Commencer à mesurer', sosDo: "🆘 Ouvrir l'écran SOS" }
};
const COMMON = {
  en: [['offline', 'Use it with no signal'], ['find', 'Find a stand spot'], ['wpadd', 'Mark a waypoint'], ['truck', 'Get back to my truck'], ['gps', 'GPS not working'], ['codeenter', 'Enter my access code']],
  fr: [['offline', "L'utiliser sans réseau"], ['find', 'Trouver un mirador'], ['wpadd', 'Marquer un repère'], ['truck', 'Retourner au camion'], ['gps', 'Le GPS ne marche pas'], ['codeenter', "Entrer mon code d'accès"]]
};
let brain = null, byId = null, log = [], A = null, L = 'en', T = TX.en;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function setup(api) {
  A = api; L = api.FR ? 'fr' : 'en'; T = TX[L];
  if (!brain) {
    const en = parseHelp(EN), list = L === 'fr' ? parseHelp(FRT).map(f => { const e = en.find(x => x.id === f.id) || {}; return { ...f, go: e.go || '', rel: e.rel || [] }; }) : en;
    byId = new Map(list.map(e => [e.id, e])); brain = makeBrain(L, list);
    const s = document.createElement('style'); s.appendChild(document.createTextNode(CSS)); document.head.appendChild(s);
  }
}
function md(src) { // the answers are written in plain text: **bold**, "1." steps, "-" lists
  const live = A.live(), inl = s => esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  let out = '', list = '', para = [];
  const flush = () => { if (para.length) out += `<p>${para.map(inl).join('<br>')}</p>`; para = []; }, end = () => { if (list) out += `</${list}>`; list = ''; };
  src = src.replace(/%(TRIAL|GPS|WIND|OFFL|LEGAL)%/g, (m, k) => live[k] ? live[k] + '\n\n' : '');
  for (const ln of src.split('\n')) {
    const m = ln.match(/^(\d+\.|-) (.*)$/);
    if (m) { flush(); const k = m[1] === '-' ? 'ul' : 'ol'; if (list !== k) { end(); out += `<${k}>`; list = k; } out += `<li>${inl(m[2])}</li>`; }
    else if (!ln.trim()) { flush(); end(); }
    else if (ln.trim() === '%INSTALL%') { flush(); end(); out += A.install(); }
    else { end(); para.push(ln); }
  }
  flush(); end(); return out;
}
const $$ = s => { try { return document.querySelector(s); } catch { return null; } };
const seen = el => el && el.getClientRects().length > 0;
function goBtn(e) { // the button that takes you there, if there's something to show
  if (!e.go) return '';
  const [k, r] = e.go.split(':');
  if (k === 'map' && !seen($$(r))) return '';
  return `<button class="btn ${r === 'sos' ? 'red' : 'pri'} grow" data-go="${e.id}">${k === 'do' ? (r === 'sos' ? T.sosDo : T[r]) : T.show}</button>`;
}
function pulse(el) {
  if (!el) return; const p = el.matches('input[type=checkbox]') ? el.closest('.tog') || el : el;
  p.classList.remove('hPulse'); void p.offsetWidth; p.classList.add('hPulse'); setTimeout(() => p.classList.remove('hPulse'), 4300);
}
function showMe(id) {
  const e = byId.get(id); if (!e) return; const [k, r] = e.go.split(':');
  if (k === 'do') { A.act[r]?.(); return; }
  if (k === 'map') { A.closeSheet(); pulse($$(r)); return; }
  const [tab, sel] = r.split('#').length > 1 ? [r.slice(0, r.indexOf('#')), r.slice(r.indexOf('#') + 1)] : [r, ''];
  A.tab(tab); if (!sel) return;
  // "#a" is an id; a leading "." is a class; the first one that's on the screen wins
  const body = document.getElementById('sheetBody'), el = sel.split(',').map(s => s.trim()).map(s => /^[.\w]*$/.test(s) && !s.startsWith('.') && document.getElementById(s) || (() => { try { return body.querySelector(s.startsWith('.') || s === 'h2' ? s : '#' + s); } catch { return null; } })()).find(Boolean);
  if (!el) return; if (el.tagName === 'DETAILS') el.open = true;
  const box = el.matches('input[type=checkbox]') ? el.closest('.tog') || el : el;
  box.style.scrollMarginTop = '60px'; // clear of the close button
  box.scrollIntoView({ block: el.tagName === 'DETAILS' || box.offsetHeight > 200 ? 'start' : 'center' }); if (box.offsetHeight < 260) pulse(el);
}
const chips = ids => ids.length ? `<div class="hChips">${ids.map(([id, l]) => `<button type="button" data-id="${id}">${esc(l)}</button>`).join('')}</div>` : '';
const ch = ids => chips(ids.filter(i => byId.has(i)).map(i => [i, byId.get(i).q]));
function card(x) {
  const you = x.q ? '<div class="hYou"></div>' : '';
  if (x.em) return `${you}<div class="hAns em"><b class="t">${T.em}</b><p>${T.em2}</p><div class="row"><a class="btn red grow" href="tel:911">${T.call}</a><button class="btn red grow" data-sos="1">${T.sos}</button></div><p class="also">${T.notEm}</p>${ch(x.alt)}</div>`;
  if (!x.id) return `${you}<div class="hAns"><p>${T.none}</p>${x.alt.length ? `<p class="also">${T.near}</p>${ch(x.alt)}` : ''}</div>`;
  const e = byId.get(x.id), b = goBtn(e);
  return `${you}<div class="hAns">${x.sure === 1 ? `<p class="lead">${T.maybe}</p>` : ''}<b class="t">${esc(e.q)}</b>${md(e.a)}${b ? `<div class="row">${b}</div>` : ''}${x.alt.length ? `<p class="also">${x.sure === 1 ? T.or : T.also}</p>${ch(x.alt)}` : ''}</div>`;
}
function answer(q) {
  const lastId = log.length ? log[log.length - 1].id : null, r = brain.find(q, lastId), h = r.hits, em = emergency(L, q);
  if (em) return { q, em: true, id: null, alt: [...new Set(['truck', ...h.filter(a => a.s > 0.3).slice(0, 2).map(a => a.id)])].filter(i => i !== 'sos').slice(0, 3) };
  if (!r.sure) return { q, id: null, alt: h.filter(a => a.s >= 0.16 && a.c >= 0.2).slice(0, 3).map(a => a.id) };
  const top = h[0], e = byId.get(top.id), near = h.slice(1, 4).filter(a => a.s >= (r.sure === 1 ? 0.45 : 0.72) * top.s).map(a => a.id);
  return { q, id: top.id, sure: r.sure, alt: [...new Set([...near, ...(r.sure === 1 && near.length ? [] : e.rel)])].filter(i => i !== top.id).slice(0, 3) };
}
function draw(host, jump) {
  const cur = log[log.length - 1], old = log.slice(-6, -1).reverse();
  host.className = 'hAsk'; host.querySelector('.hint').hidden = !!cur;
  host.querySelector('.hOut').innerHTML = cur ? card(cur) + (old.length ? `<details class="hOld"><summary>${T.old(old.length)}</summary>${old.map(card).join('')}</details>` : '') : chips(COMMON[L]);
  const y = [...host.querySelectorAll('.hYou')]; [cur, ...old].filter(x => x && x.q).forEach((x, i) => y[i]?.appendChild(document.createTextNode(x.q)));
  if (jump) { const s = document.getElementById('sheet'); s.scrollTop = Math.max(0, host.offsetTop - 62); }
}
function mount(host, api) {
  setup(api);
  host.className = 'hAsk';
  host.innerHTML = `<form><input id="hQ" type="text" enterkeyhint="send" autocomplete="off" maxlength="200" placeholder="${T.ph}" aria-label="${T.h}"><button class="btn pri" type="submit">${T.go}</button></form><p class="hint mute sm">${T.hint}</p><div class="hOut" aria-live="polite"></div>`;
  draw(host);
  const inp = host.querySelector('input');
  host.querySelector('form').onsubmit = ev => { ev.preventDefault(); const q = inp.value.trim(); if (!q) { inp.focus(); return; } log.push(answer(q)); inp.value = ''; inp.blur(); draw(host, true); };
  host.querySelector('.hOut').onclick = ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.id) { const e = byId.get(b.dataset.id); log.push({ q: '', id: e.id, sure: 2, alt: e.rel.filter(i => byId.has(i)).slice(0, 3) }); draw(host, true); }
    else if (b.dataset.go) showMe(b.dataset.go);
    else if (b.dataset.sos) A.act.sos();
  };
}
window.SUHA_HELP = { mount, answer: (q, api) => { setup(api); return answer(q); }, get list() { return byId && [...byId.values()]; }, showMe };
})();
