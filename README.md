# eunjikim.media

Source for Eunji Kim's website. It is a plain static site: every page is an HTML file, and GitHub Pages serves this repository as-is from the `main` branch. There is nothing to build or install.

## Where things are

| What you want to change | File |
|---|---|
| Intro text and the "Latest" box | `index.html` |
| Book page | `book/index.html` |
| Papers, abstracts, keywords | `research/index.html` |
| Awards and fellowships | `honors/index.html` |
| Courses | `teaching/index.html` |
| Press, podcasts, interviews | `media/index.html` |
| Workshop page | `meew/index.html` |
| CV | `cv/Eunji_Kim_CV.pdf` |
| Photos | `img/` |
| Colors, fonts, layout (all pages) | `assets/site.css` |

## Common updates

**Replace the CV.** Upload the new PDF to the `cv` folder with exactly the name `Eunji_Kim_CV.pdf`, replacing the old one. The CV page displays that file and the download button serves it.

**Add a "Latest" item.** In `index.html`, find `<section class="latest-box"` and copy one of the `<li>…</li>` lines. The first word (`Award`, `Book`, `New papers`, …) goes inside `<span class="lk">`.

**Add a paper.** In `research/index.html`, copy an existing `<details class="card" …>` block and edit it. The `data-tags` attribute controls which keyword filters show the paper; the allowed tags are the `data-tag` values on the filter buttons at the top of that page. Put the paper's DOI in `data-doi` to get an Altmetric badge.

**Header, left column and footer** are repeated in every page file, so a change there (for example a new link under the photo) has to be made in each `index.html`.

Changes go live a minute or two after they are committed to `main`.

## Old addresses

`publication/` and `resume/` redirect to `research/` and `cv/`, and `s/ek_cv_2026oct.pdf` is a copy of the CV, so links to the previous Squarespace site keep working. When the CV changes, replace that copy too or delete it.
