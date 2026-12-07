<p align="center">
  <img src="https://raw.githubusercontent.com/tonewright/.github/main/profile/banner.png" alt="Overtone and Timbre" width="100%">
</p>

<h3 align="center">Your Wuthering Waves mods on DirectX 12, all in one app.</h3>

<p align="center">
  <a href="https://tonewright.dev/"><img src="https://img.shields.io/github/v/release/tonewright/overtone-releases?filter=Timbre*&display_name=release&label=Download&labelColor=161920&color=d9c08a&style=for-the-badge" alt="Download Timbre"></a>
  <a href="https://tonewright.dev/guides.html"><img src="https://img.shields.io/badge/Guides-161920?style=for-the-badge" alt="Guides"></a>
  <a href="https://discord.gg/QrD7CSGAbC"><img src="https://img.shields.io/badge/Discord-161920?style=for-the-badge&logo=discord&logoColor=white" alt="Discord"></a>
  <a href="https://github.com/tonewright/overtone-releases/issues"><img src="https://img.shields.io/badge/Report%20a%20problem-161920?style=for-the-badge" alt="Report a problem"></a>
</p>

<br>

<table>
  <tr>
    <th width="50%">Overtone<br><sub>in the game</sub></th>
    <th width="50%">Timbre<br><sub>on your desktop</sub></th>
  </tr>
  <tr>
    <td valign="top">
      <ul>
        <li>Plays your mods with the game on DirectX 12.</li>
        <li>Wear several mods on one character, like an outfit and a skin together.</li>
        <li>Change outfits, toggles and presets in game from its menu, with keyboard or controller.</li>
        <li>Give any character a smile, a wink or a pout from its menu or a face wheel.</li>
        <li>Take screenshots without the game's interface.</li>
        <li>Steps aside when you start the game from XXMI, so you can keep both.</li>
      </ul>
    </td>
    <td valign="top">
      <ul>
        <li>Find and download mods from GameBanana, and get their updates.</li>
        <li>Your mods sorted by character, each shown on its character in 3D.</li>
        <li>Turn mods on and off, mix pieces of different outfits, save looks as presets.</li>
        <li>Paint tattoos, freckles and recolours on a character, seen in game as you paint.</li>
        <li>Send a mod to a friend as a picture or a code.</li>
        <li>Health tells you which mods are broken and why.</li>
        <li>Undo what you changed, step by step.</li>
        <li>Starts the game and keeps Overtone up to date.</li>
      </ul>
    </td>
  </tr>
</table>

## Get started

1. [Download Timbre](https://tonewright.dev/) and run the setup. It installs for you alone, no administrator needed.
2. Follow Timbre's first setup. It finds the game for you.
3. Press **Play**. Timbre brings Overtone with it.

You play on Windows 10 or 11. Timbre also runs on Linux, for a library you play from a Windows PC
([Timbre on a Mac or Linux](https://tonewright.dev/mac-and-linux.html)). The [Getting started](https://tonewright.dev/getting-started.html) guide walks through it,
and [Coming from WWMI](https://tonewright.dev/from-wwmi.html) says what changes for the mods you have.

> [!NOTE]
> Beta builds are not signed yet. When Windows SmartScreen stops the setup, choose **More info**, then **Run anyway**.
> With Smart App Control on, the game cannot load Overtone until builds are signed.

## Something wrong?

Most problems are answered in [When a mod does not draw right](https://tonewright.dev/troubleshoot.html).

To report one, press **Report** at the foot of Timbre's left bar: it saves a report file and opens an issue here with
your note filled in. Without Timbre, [open an issue](https://github.com/tonewright/overtone-releases/issues/new) and
attach `overtone.log` from `%LOCALAPPDATA%\Overtone\wuwa`.

For questions, mods and what is coming next, join us on [Discord](https://discord.gg/QrD7CSGAbC).

## Beta

Free to use, not for redistribution: the terms are in `TERMS.txt` in each release, third-party licences in
`NOTICES.txt`. The source is to be published under an open-source licence; `TERMS.txt` says what is and is not
promised.

<details>
<summary>What each release holds</summary>

<br>

| Tag | What it is |
| :--- | :--- |
| `timbre-v…` | Timbre's setup. The only download you need. |
| `runtime-v…` | Overtone. Timbre fetches it for you. |
| `mcp-v…` | `overtone-mcp.exe`, which lets an AI assistant read and manage your mods. |

Versions are dates: `26.1013.0` is the first build of 13 October 2026. Every release carries a signed `index.toml`
saying which versions work together; Timbre reads it to update.

</details>
