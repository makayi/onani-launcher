# Onani Launcher website

The website for Onani Launcher, a calm home screen for Google TV. Plain HTML, CSS and JavaScript: no build step here, and nothing loaded from other sites.

- `index.html`: the words and the drawn TV screens
- `unlock.html`: how to unlock the Home button switch with a computer
- `privacy.html`: the privacy policy. When the app starts to use another service or permission, change it and its date
- `style.css`: the look
- `site.js`: the movement as you scroll
- `release.js`: the download, the recording and the address for questions
- `404.html`: shown for a wrong address

## A new release
1. Attach the app file and its `version.json` to a GitHub release. The app needs both to find updates.
2. Put its address, version, size and SHA-256 in `release.js`, and the same four in `index.html`, for browsers without script.

The line with an address for questions stays hidden until `release.js` has one. To take the recording off the page, empty `video` and `poster` in `release.js`, and delete the `media` folder. Its part and its small print then disappear without a gap.

The app's own code isn't in this repository.

## Look at it on your computer
Run `python3 -m http.server` in this folder, and open the address it prints.

## Credits
- Inter, by The Inter Project Authors, under the SIL Open Font License 1.1 (`fonts/OFL.txt`).
- Film posters and album covers: real ones, whose makers let anyone use them. That doesn't mean they endorse Onani Launcher. Cut to fit, without small print, and some titles moved or recoloured. Each cut version is under the same licence as its original. `share.png` shows some of them. The files, in `img/`:
  - [Chickenhare and the Hamster of Darkness](https://commons.wikimedia.org/wiki/File:CHICKENHARE_AFFICHE_GENERIQUE_120_INTER_HD.jpg): nWave Pictures and Octopolis, shared by Alexandre Milazzo. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). (`pool`, `tv-pool`)
  - [Sew Torn](https://commons.wikimedia.org/wiki/File:Sew_Torn_Poster.jpg): Sew Torn, LLC. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). (`cabin`, `tv-cabin`)
  - [Jellyfish](https://commons.wikimedia.org/wiki/File:Jellyfish_poster.jpg): James Gardner. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). (`orbit`, `tv-orbit`, `soft-orbit`)
  - [Olivia](https://commons.wikimedia.org/wiki/File:%27Olivia%27_poster.png): AnimitasCine, painted by Alejandra Viviana Aranda. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). (`lanterns`, `tv-lanterns`)
  - [O Prazer de Matar Insetos](https://commons.wikimedia.org/wiki/File:Insetos_Poster_1_Low.jpg): Leonardo Martinelli. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). (`harbour`, `tv-harbour`)
  - [The Road Movie](https://commons.wikimedia.org/wiki/File:The_Road_Movie_%E2%80%93_Filmplakat.jpg): GNAH Studios, Inc.. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). (`train`)
  - [Wing It!](https://studio.blender.org/projects/wing-it/): (CC) Blender Foundation, studio.blender.org. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). (`salt`, `tv-salt`)
  - [Give Up](https://commons.wikimedia.org/wiki/File:PostalService_cover300dpi.jpg): The Postal Service, Sub Pop Records. [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/). (`wave`, `tv-wave`, `wide-wave`)
  - [Wobble](https://commons.wikimedia.org/wiki/File:Black_Market_Karma_-_Wobble.jpg): Black Market Karma, by Stanley Belton. [CC0](https://creativecommons.org/publicdomain/zero/1.0/). (`shapes`, `tv-shapes`)
  - [Standing Under Bright Lights](https://commons.wikimedia.org/wiki/File:Ahf_standing_under_bright_lights.jpg): Alex Henry Foster, shared by Stephanie Bujold. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). (`stairs`, `tv-stairs`)
  - [Home](https://commons.wikimedia.org/wiki/File:Topic_feat._Nico_Santos_-_Home_-_Cover.jpg): Topic feat. Nico Santos, by Takeover MGMT. [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). (`moon`, `tv-moon`)
  - [LMIRL](https://commons.wikimedia.org/wiki/File:LMIRL_-_The_Otherness_(2021).jpg): The Otherness, shared by DoKang27. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). (`station`)
- Club badges (`badge-*.png`) belong to their clubs: Arsenal, Ipswich Town, Barcelona, Espanyol, Manchester City, Tottenham Hotspur and Brentford. They only show whose match it is. None of the clubs is behind Onani Launcher, and the open licences here don't cover the badges.
- Emirates Stadium: [Under the lights at the Emirates](https://commons.wikimedia.org/wiki/File:Under_the_lights_at_the_Emirates_(24254100179).jpg) by Andrew Travers, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Cut, recoloured and softened. (`pitch`, `tv-pitch`)
- Kimi Antonelli's Mercedes at the 2026 Dutch Grand Prix: [photo by Steffen Prößdorf](https://commons.wikimedia.org/wiki/File:2026-08-23_Motorsport,_Formel_1,_Gro%C3%9Fer_Preis_der_Niederlande_2026_STP_2969.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Cut, recoloured and softened; our version is under the same licence. (`car`, `tv-car`)
- The recording in `media/` is from a real TV. The shows, films, music, stations, apps and logos in it belong to their owners.
- App names and logos belong to their owners. Onani Launcher isn't made or endorsed by any of them.
