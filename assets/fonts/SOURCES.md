# Site fonts

Local copies of two variable fonts from Google Fonts, served from `site/assets/fonts/` so no page
loads anything from a font host. Downloaded once on 2026-12-21 (SBH, SPEC C-8 and D-14) from the CSS
API request

`https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,400..700,0..100&family=Hanken+Grotesk:wght@400..700&display=swap`

with a desktop Chrome user agent (WOFF2 answer). Only the axes the stylesheet uses are kept:
Fraunces `opsz` 9-144, `wght` 400-700, `SOFT` 0-100 (no `WONK`); Hanken Grotesk `wght` 400-700.
Both fonts are licensed under the SIL Open Font License 1.1; the licence texts are in
`OFL-Fraunces.txt` and `OFL-HankenGrotesk.txt`.

| file | origin URL | version or date | sha256 |
|---|---|---|---|
| fraunces-latin.woff2 | https://fonts.gstatic.com/s/fraunces/v40/6NUI8FyLNQOQZAnv9bYEvCeYdG9Ea92uemAO8UikR_BPug.woff2 | Google Fonts v40, downloaded 2026-12-21 | 700201994fadcc9632a6e958071872e3b8b385b9d764aaba55fa03ef174e52f2 |
| fraunces-latin-ext.woff2 | https://fonts.gstatic.com/s/fraunces/v40/6NUI8FyLNQOQZAnv9bYEvCeYdG9Ea92uemAO_0ikR_BPumo3.woff2 | Google Fonts v40, downloaded 2026-12-21 | f96cfd1feaff7500187be32ad4ae1ed37375daae65edc5e0b7573015a1af74e0 |
| hanken-grotesk-latin.woff2 | https://fonts.gstatic.com/s/hankengrotesk/v12/ieVn2YZDLWuGJpnzaiwFXS9tYtpd59CxCis4.woff2 | Google Fonts v12, downloaded 2026-12-21 | 1f21c6eaa0000f3329cfcfac966b43d5bebf5aa610303e33294ac31bc6f4bb59 |
| hanken-grotesk-latin-ext.woff2 | https://fonts.gstatic.com/s/hankengrotesk/v12/ieVn2YZDLWuGJpnzaiwFXS9tYtpT59CxCis4UvI.woff2 | Google Fonts v12, downloaded 2026-12-21 | a1376a563717f1efa2f5286ab23da2b61ae8dec827a77b97adfa01cad4ec4ee2 |

## unicode-range values (from the same CSS answer)

- `latin` files: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`
- `latin-ext` files: `U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF`

## Licence texts

- `OFL-Fraunces.txt`: https://raw.githubusercontent.com/google/fonts/main/ofl/fraunces/OFL.txt (downloaded 2026-12-21; sha256 bdf4c22802eaf804f998195871c6b8938aac2ac14b2d78a8bd66a6f1eced833b)
- `OFL-HankenGrotesk.txt`: https://raw.githubusercontent.com/google/fonts/main/ofl/hankengrotesk/OFL.txt (downloaded 2026-12-21; sha256 e02ccb89a86839b22feff7872ff5cc355cc0f58318d29eee20e2cf83a612f16d)
