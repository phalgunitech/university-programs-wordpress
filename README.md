# University Mumbai WordPress Practical

This submission integrates the supplied static University Website frontend with a custom WordPress Programs module.

## Structure

- `wp-content/themes/university-mumbai` – classic theme templates, supplied visual assets, and all Programs functionality.
- `wp-content/themes/university-mumbai/includes` – CPT, taxonomy, metadata, routing, seeder, tracking REST endpoint, and shared helpers.

## Setup

1. Copy `wp-content` into a WordPress installation.
2. Activate the **University Mumbai** classic theme. No custom or third-party plugin is required.
3. Visit Settings → Permalinks and save once if needed.
4. Add programs manually, or visit `/wp-admin/edit.php?post_type=program&upm_seed=1&_wpnonce=...` after generating a nonce for the seeded data utility.
5. If using the optional admin build, run `npm install && npm run build` inside `wp-content/themes/university-mumbai`. The Programs functionality is loaded by the theme.

## Routes

- `/programmes`
- `/programmes/undergraduate`
- `/programmes/postgraduate`
- `/programmes/{program-slug}`

## Tracking

Tracked elements use the shared `upm_track_attr()` PHP helper. Events are sent to `POST /wp-json/programs/v1/track` and written as JSON Lines to `wp-content/uploads/logs/data-track.log` with file locking. The endpoint strictly accepts click events with `link` or `button` labels, rejects oversized and unknown payloads, rate-limits requests, and does not record personal data.

## Decisions and limitations

The supplied homepage styles and image assets are retained. A classic theme was selected because the task is centered on PHP templates, a custom post type, metadata, routing, and a theme-owned backend. Programme listing/detail pages use the same palette and card language, and use native WordPress templates plus vanilla event delegation. A production deployment could additionally add a REST nonce for authenticated tracking, a real enquiry submission handler, and a server-side WXR export containing uploaded media.

## AI disclosure

OpenAI Codex was used to assist with scaffolding, implementation, and documentation. All generated code should be reviewed and tested in the target WordPress environment.

## Git workflow

The repository follows the required promotion path:

```text
feature/programs-module → dev → uat → main
```

Merged pull requests:

- Feature/programs module → dev
- Dev → uat
- Uat → main

## Sample tracking events

The following examples represent events from different tracked elements:

```jsonl
{"timestamp":"2026-11-27T10:00:00+00:00","page_url":"/programmes/","payload":{"type":"click","event":"link","link":{"label":"program-card"},"content_data":{"sectionName":"programme-listing","uiComponent":"componentCard"}}}
{"timestamp":"2026-11-27T10:01:00+00:00","page_url":"/programmes/","payload":{"type":"click","event":"link","link":{"label":"filter-all"},"content_data":{"sectionName":"programme-listing","uiComponent":"componentFilter"}}}
{"timestamp":"2026-11-27T10:02:00+00:00","page_url":"/programmes/undergraduate/","payload":{"type":"click","event":"link","link":{"label":"filter-undergraduate"},"content_data":{"sectionName":"programme-listing","uiComponent":"componentFilter"}}}
{"timestamp":"2026-11-27T10:03:00+00:00","page_url":"/programmes/postgraduate/","payload":{"type":"click","event":"link","link":{"label":"filter-postgraduate"},"content_data":{"sectionName":"programme-listing","uiComponent":"componentFilter"}}}
{"timestamp":"2026-11-27T10:04:00+00:00","page_url":"/programmes/computer-science/","payload":{"type":"click","event":"link","link":{"label":"home"},"content_data":{"sectionName":"breadcrumbs","uiComponent":"componentLink"}}}
{"timestamp":"2026-11-27T10:05:00+00:00","page_url":"/programmes/computer-science/","payload":{"type":"click","event":"link","link":{"label":"back-to-programmes"},"content_data":{"sectionName":"programme-overview","uiComponent":"componentLink"}}}
{"timestamp":"2026-11-27T10:06:00+00:00","page_url":"/programmes/computer-science/","payload":{"type":"click","event":"link","link":{"label":"program-type"},"content_data":{"sectionName":"programme-overview","uiComponent":"componentLink"}}}
{"timestamp":"2026-11-27T10:07:00+00:00","page_url":"/programmes/computer-science/","payload":{"type":"click","event":"link","link":{"label":"apply-now"},"content_data":{"sectionName":"programme-overview","uiComponent":"componentLink"}}}
{"timestamp":"2026-11-27T10:08:00+00:00","page_url":"/programmes/computer-science/","payload":{"type":"click","event":"button","button":{"label":"open-enquiry-form"},"content_data":{"sectionName":"programme-overview","uiComponent":"componentButton"}}}
{"timestamp":"2026-11-27T10:09:00+00:00","page_url":"/","payload":{"type":"click","event":"link","link":{"label":"apply-now"},"content_data":{"sectionName":"homepage","uiComponent":"componentLink"}}}
```
