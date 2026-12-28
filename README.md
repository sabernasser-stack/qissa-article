# Qissa — long-form article page

![Qissa: the article opening with its lead illustration](docs/desktop-front.png)

A long-form story page for an invented culture magazine: a reading progress bar, a section rail, drop caps, pull quotes, clickable footnotes and a text-size control, with all the artwork drawn in SVG.

**Live demo:** https://sabernasser-stack.github.io/qissa-article/

**This is a self-built demo by Eng Saber**, made to show front-end and interface work. Qissa is an invented magazine and the article is invented too: the binders, the shops, the people quoted and the prices were all made up for the demo. Nothing here describes a real business or a real interview. It is not client work.

## What it demonstrates

- **A sticky reading progress bar** across the top that fills as the story scrolls, and resets at the top.
- **A section rail** beside the body listing the story's sections, with the current one marked as you reach it.
- **Long-form typography**: a drop cap on the opening paragraph, a pull quote set apart from the body, and a reading time worked out from the word count rather than typed in.
- **Clickable footnotes**: each marker in the body highlights its note in the list at the end and scrolls to it.
- **A text-size control** in the header (A− / A+) that scales the body type between two limits and holds the setting.
- **SVG artwork**: the lead illustration of bound books on a workbench and the related-story thumbnails are drawn in SVG, not photographed.
- **Share controls**: copy the page link, or open the print view.
- **Related stories** and a mobile layout that keeps the same reading rhythm on a phone.

## How it is built

HTML5, CSS3 and vanilla JavaScript, with no build step and no libraries. Progress, reading time, section highlighting, footnotes and type size are all handled in a short script; the type scale is a single CSS variable. Nothing is sent anywhere.

## Screenshots

| Front | Footnote opened |
| --- | --- |
| ![Front](docs/desktop-front.png) | ![Footnote](docs/desktop-note.png) |

| Full page | Phone |
| --- | --- |
| ![Full page](docs/desktop-full.png) | ![Mobile](docs/mobile-front.png) |

| Phone, mid-article |
| --- |
| ![Mobile body](docs/mobile-body.png) |

---

Designed & built by Eng Saber — [Mostaql](https://mostaql.com/u/sabernasser) · [Fiverr](https://www.fiverr.com/saber_nasser) · [Freelancer](https://www.freelancer.com/u/sabernasser) · [LinkedIn](https://www.linkedin.com/in/saber-nasser-b3685740b)
