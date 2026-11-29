---
title: Daymine privacy policy
permalink: /privacy/
---

# Daymine privacy policy

*Effective 2026-11-29.*

**The developer receives nothing about you.** There are no accounts, analytics, advertising or tracking, and no server run by the developer. The only exception is crash reports and feedback that you choose to send through Apple (see below).

To put the weather and place name on a photo, the app asks Apple for them: Apple's weather service (WeatherKit) for the weather, and Apple's geocoding service for place names. Everything else stays on your device, and in your own iCloud if you use it. Nothing goes to any other company.

## What the app sends, and to whom

- **To Apple, for the weather:** the position (the photo's, yours, or a place you searched for) rounded to two decimal places (about 1 km), and the photo's date and time: the hour it was taken in and, if the stamp shows the day's high and low, the 26 hours from that moment, which covers the day it was taken on. The app asks when you open a photo that has a location saved in it, use your current location, search for a place, change the photo's date or time, tap Refresh weather, or switch on High / low. It also asks when you reopen a photo from History: History doesn't keep Apple's weather, so the app looks it up again. (While the app stays open it remembers weather it has already looked up, in memory only, so reopening the same photo again doesn't ask twice, unless the stamp now shows the day's high and low and they weren't looked up before.) Photos dated before August 2021, or more than 10 days ahead, aren't asked about at all: Apple's weather doesn't cover them. The request goes through iOS to Apple's WeatherKit service, which is told that it comes from Daymine and, like any internet service, sees your device's IP address. Apple [says of WeatherKit](https://developer.apple.com/weatherkit/) that location information "is used only to provide weather forecasts, is not associated with any personally identifiable information, and is never tracked between requests."
- **From Apple, the Apple Weather logo:** the logo shown next to the weather in the app is loaded from Apple when it's first needed. That request carries nothing about your photo, its position or its date; like any internet request, it shows Apple's server your device's IP address. The "Other data sources" link beside it opens [Apple's page](https://developer.apple.com/weatherkit/data-source-attribution/) in your browser.
- **To Apple, for place names:** when a photo has a location, or you use your current location, the app asks Apple's geocoding service for the name of the place, sending the position as the photo or your device gave it (not rounded). When you search for a place, the text you type is sent to Apple to find it. This is covered by [Apple's privacy policy](https://www.apple.com/legal/privacy/).
- **Your current location** is used only when you ask for it (or take a photo with the camera in Daymine, so it can look up the weather where you are), and only while you're using the app. Location access is optional: you can always search for a place instead.

Nothing else leaves the app. The app doesn't send your photos anywhere: it reads the date, time and location saved in a photo on your device.

## What stays on your device

- **History:** for each photo you save or share, a copy of the original photo (up to 4096 pixels on the long side), a small picture of the stamped result, and the settings to reopen it: the photo's date, time zone and position, the place name, the stamp's layout, and a note that its weather comes from Apple. The weather itself isn't kept, in History or in any cache on the device: it's looked up again when you reopen the photo, and if you're offline then, the photo opens with its date and place and the weather appears once you're back online. The small picture shows the stamp as you saved it, without the weather. (Photos stamped by beta builds up to 0.11 (12) do keep the weather those builds stored; see the end of this page.)
- **Your layouts**, the current arrangement of the stamp, and your choices of temperature unit, snapping and the weather credit on photos.
- **In your iCloud, if you use it:** your saved layouts (their names and stamp settings: no photos, places or weather) and the latest photos in your History (20 unless you choose 10, 50 or all under **Keep in iCloud** in About: each photo's copy, its small picture, and its settings: the date, time zone, position, place name and layout) are also kept in your iCloud account, so your other devices have them. Older photos stay in History on the devices that have them. History in iCloud counts toward your iCloud storage, and its settings are stored encrypted. Weather from Apple isn't kept there either. (Photos from beta builds up to 0.11 (12) take the weather they stored with them.) To keep History off iCloud, turn off **Sync History with iCloud** in About. Apple keeps all of this for you under its privacy policy; the developer can't see it.
- **Shared photos:** when you share, the stamped photo is written to a temporary file for the app you share to. The file carries no GPS position or camera details, but its name gives the date and time set on the stamp (for example "Daymine 2026-06-21 1830.jpg"), and the picture shows whatever is on the stamp, the place name included if it's there. It's deleted the next time you share from the same window, or the next time the app starts.

This is kept in the app's own storage, which iOS includes in your device's backups (to iCloud or to a computer) if you back up.

The app reads only the photos you pick. To save a stamped photo, it asks for permission to add photos to your library, not to read it. A saved copy carries the date and location the stamp is set to: the original photo's, so it sits next to it in Photos, unless you changed the date or chose another place. Photos you save are then part of your library, and sync with iCloud Photos if you use it.

## Deleting your data

- **One photo:** in History, swipe left on it and tap Delete. This deletes Daymine's copy and its settings, and, if History syncs with iCloud, the copy in iCloud and on your other devices too. Photos you saved to your library stay there; delete them in Photos.
- **Everything:** delete the app. That removes its History, layouts and settings from the device. Copies in older backups are removed as those backups are replaced. Saved layouts and History in iCloud stay there after the app is deleted. To remove them from iCloud, delete them in the app first (Layouts or History, then swipe one left), or delete Daymine's data in iOS Settings: your name, then iCloud, then Manage Storage (or Storage), then Daymine. Deleting it there leaves History on your devices as it is, and Daymine stops syncing History until you turn the switch in About on again.

The developer holds no data about you, so there is nothing to ask the developer to delete. What Apple keeps of the requests above is covered by [Apple's privacy policy](https://www.apple.com/legal/privacy/).

## Crash reports

If you've chosen in iOS Settings to share analytics with app developers, or you send feedback through TestFlight, Apple passes crash reports and that feedback on to the developer. Daymine adds nothing to them, and keeps no logs of positions, place searches or photos.

## Children

Daymine isn't directed at children. It has no accounts and doesn't ask anyone's age, so it works the same way for everyone: the developer receives nothing, and the only things that leave the device are the weather and place-name requests to Apple described above.

## Changes and contact

If this policy changes, this page will say so, with a new date.

Beta builds up to 0.11 (12) got the weather from Open-Meteo, a free weather service, not from Apple. They sent it the photo's position, to four decimal places, and the dates around the photo. Open-Meteo's [terms](https://open-meteo.com/en/terms) say its server logs are deleted after 90 days. Weather those builds looked up stays in your History until you delete the photo from it. Reopening such a photo uses that weather and asks no one. If you tap Refresh weather on it, or change its date or location (editing just the place name asks nothing), the app asks Apple, as for any photo; if Apple answers, saving or sharing it after that replaces the stored weather with Apple's, which isn't kept. The app never asks Open-Meteo. The About screen credits Open-Meteo for it.

Questions: email [support@daymineapp.com](mailto:support@daymineapp.com), or use **Send Beta Feedback** in the TestFlight app.
