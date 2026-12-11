---
name: LyricsBuddy
tagline: Synced Lyrics + Translations
summary: Live lyrics for Spotify and Apple Music, translated and romanized on your device, with annotations, song details, and lyrics that float over other apps.
description: Live lyrics for Spotify and Apple Music, translated and romanized on your device, with annotations, song details, and lyrics that float over other apps.
keywords: karaoke,romanization,romaji,pinyin,kpop,jpop,cpop,translate,meaning,annotations,credits,sing along
appStoreUrl: "https://apps.apple.com/app/id6762755070"
color: "#E0306A"
hero:
  sub: Follow along line by line, translate and romanize on-device, explore annotations and credits, and float lyrics over any app.
  foldable:
    - id: lyrics
      label: Lyrics
      icon: mic-vocal
      open:
        src: /assets/apps/lyricsbuddy/screenshot-open-translation.jpg
        alt: LyricsBuddy open on iPhone Duo showing synced lyrics for Lantern Season by Juniper Vale, with the current Chinese line shown with pinyin above it and an English translation below, and the now playing bar with playback controls
        caption: Unfolded — lyrics follow the song, with pinyin and a translation under lines in other languages.
      closed:
        src: /assets/apps/lyricsbuddy/screenshot-closed-translation.jpg
        alt: LyricsBuddy closed on iPhone Duo cover display showing synced lyrics with the current Chinese line romanized in pinyin and translated into English
        caption: Folded shut — the same synced lyrics, romanization and translation on the cover display.
    - id: details
      label: Details
      icon: info
      open:
        src: /assets/apps/lyricsbuddy/screenshot-open-trackInfo.jpg
        alt: LyricsBuddy open on iPhone Duo with synced lyrics on the left and a song details column on the right showing release year, length, listeners, plays, an About section and songwriting and production credits
        caption: Unfolded — song details sit in a column beside the lyrics.
      closed:
        src: /assets/apps/lyricsbuddy/screenshot-closed-trackInfo.jpg
        alt: LyricsBuddy closed on iPhone Duo cover display showing a song details sheet with release year, length, listeners, plays and an About section for Lantern Season
        caption: Folded — swipe up on the now playing bar for the song, album and artist details.
    - id: annotations
      label: Meaning
      icon: message-square-quote
      open:
        src: /assets/apps/lyricsbuddy/screenshot-open-annotation.jpg
        alt: LyricsBuddy open on iPhone Duo showing an annotation popover explaining the meaning of the lyric line "Salt on the window, the ferry's running late"
        caption: Unfolded — tap an annotated line to read what it means.
      closed:
        src: /assets/apps/lyricsbuddy/screenshot-closed-annotation.jpg
        alt: LyricsBuddy closed on iPhone Duo cover display showing an annotation sheet explaining the lyric line "Salt on the window, the ferry's running late"
        caption: Folded — annotations open in a sheet over the lyrics.
    - id: share
      label: Share
      icon: share
      open:
        src: /assets/apps/lyricsbuddy/screenshot-open-lyricCard.jpg
        alt: LyricsBuddy open on iPhone Duo showing the Share Lyrics composer with a lyric card image for "Hold the light a little longer", pinyin and translation toggles, and a list of lines to choose from
        caption: Unfolded — pick up to six lines and turn them into a lyric card to share.
      closed:
        src: /assets/apps/lyricsbuddy/screenshot-closed-lyricCard.jpg
        alt: LyricsBuddy closed on iPhone Duo cover display showing the Share Lyrics composer with a lyric card for "Hold the light a little longer" and a list of lines to choose from
        caption: Folded — make and share lyric cards from the cover display too.
    - id: pip
      label: PiP
      icon: picture-in-picture-2
      open:
        src: /assets/apps/lyricsbuddy/screenshot-open-pip.jpg
        alt: LyricsBuddy open on iPhone Duo showing a floating Picture in Picture lyrics window with the line "Paint the water gold below" over the Home Screen
        caption: Unfolded — switch away and the current lyric keeps floating over other apps.
      closed:
        src: /assets/apps/lyricsbuddy/screenshot-closed-pip.jpg
        alt: LyricsBuddy closed on iPhone Duo cover display showing a floating Picture in Picture lyrics window with the line "Paint the water gold below" over the Home Screen
        caption: Folded — floating lyrics follow you onto the cover display.
featuresTitle: Go deeper into the songs you love.
features:
  - icon: mic-vocal
    title: Synced Lyrics
    desc: Lyrics scroll in time with Spotify or Apple Music, with tap-to-seek and artwork-tinted backgrounds.
  - icon: languages
    title: Translation & Romanization
    desc: Translate lyrics on-device into your language and view pinyin, rōmaji, or Korean romanization above each line.
  - icon: message-square-quote
    title: Annotations & Song Details
    desc: Read Genius lyric annotations inline, plus songwriting credits, album history, Wikipedia articles, and setlist stats.
  - icon: picture-in-picture-2
    title: Floating Lyrics (PiP)
    desc: Keep live lyrics floating over other apps automatically when you switch away, with built-in playback controls.
  - icon: share-2
    title: Lyrics Cards & Sharing
    desc: Turn your favorite lyrics into a shareable image, or share a link to the song that opens in any streaming service.
callout:
  title: Private by design.
  desc: LyricsBuddy connects directly to Spotify or Apple Music on your device, translates and romanizes lyrics locally, and never creates accounts, tracks your listening, or collects analytics.
privacyPolicy:
  lastUpdated: December 2, 2026
  dataLeavesDevice: true
  informationWeAccess: |
    **Apple Music.** LyricsBuddy uses Apple Music to show lyrics for the song that's playing. The App asks for this permission only when you connect Apple Music, and uses Apple's MusicKit framework on your device to read the currently playing track, its playback position, and to play, pause, skip, or seek.

    **Spotify.** When you connect Spotify, the App uses the Spotify iOS SDK to read the currently playing track and its playback position and to control playback. You sign in with Spotify itself; the authorization code and refresh token that Spotify issues are sent to a token exchange service used by the App, which passes them to Spotify to start and renew your session. Your Spotify session is then kept in your device's Keychain.

    **Photo Library (add only).** LyricsBuddy saves lyric images you share to your photo library. The App asks for this permission only when you choose to save a lyric card image, and it can only add images; it cannot see the photos in your library.

    **Lyrics and song details.** To show lyrics, annotations, and song, album, and artist details, the App sends the currently playing track's title, artist, album, duration, and identifiers (such as its ISRC or Spotify link) to the services listed under Third-Party Services. These requests contain no account information or user identifiers.
  customSections:
    - title: On-Device Processing
      content: |
        Language detection, romanization (pinyin, rōmaji, and Korean, Cyrillic, and Greek romanization), Simplified/Traditional Chinese conversion, and lyric card images are all produced on your device. Translations use Apple's Translation framework and are performed on your device; Apple may download language files to your device the first time you translate a language.
  dataStorage: |
    App preferences (such as romanization, Chinese script, and floating lyrics settings) are stored locally using iOS's standard UserDefaults mechanism, lyrics you have viewed are cached in the App's storage on your device, and your Spotify session is stored in your device's Keychain. You can disconnect a music app in the App's Settings, and deleting the App removes its preferences and cached lyrics.
  thirdPartyServices: |
    Connecting Spotify or Apple Music is subject to Spotify's and Apple's respective terms and privacy policies. Lyrics and song details are looked up from LRCLIB, Genius, MusicBrainz, Cover Art Archive, Wikidata, Wikipedia and Wikimedia Commons, Last.fm, setlist.fm, and Apple Music, and each of these lookups is subject to that service's privacy policy. Song links you share open on song.link, which is subject to its own privacy policy. The App does not include any analytics, advertising, or crash-reporting SDKs.
termsOfService:
  lastUpdated: December 2, 2026
  customSections:
    - title: Music Service Connections
      content: |
        LyricsBuddy integrates with Spotify and Apple Music on your device to read currently playing track information and control playback. Use of those services may require an active account or subscription and is governed by Spotify's and Apple's respective terms. You may disconnect either service at any time in the App's Settings or your device's system Settings.
    - title: Third-Party Lyrics & Metadata
      content: |
        Synced lyrics, annotations, and song, album, and artist information are retrieved from third-party sources (including LRCLIB, Genius, MusicBrainz, Cover Art Archive, Wikidata, Wikipedia, Last.fm, setlist.fm, and Apple Music) for personal, non-commercial use. All lyrics and third-party content remain the property of their respective copyright owners and contributors.
    - title: Sharing
      content: |
        The App lets you make images of lyrics and share links to songs. Lyric images are for personal, non-commercial sharing, and you are responsible for what you share. Saving a lyric image to your photo library requires your permission, which you may revoke at any time in your device's Settings. Shared song links open on song.link, a third-party service.
---
