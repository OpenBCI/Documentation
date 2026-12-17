---
id: DocEdits
title: Editing Docs Guide 
---

This page will explain the process of contributing to the OpenBCI documentation.

## Minor Changes

If you'd like to make a minor change to our docs, such as updating a hyperlink or fixing a typo, all you need to do is:

1. Find the page you want to edit and scroll to the bottom
2. Click on the **Edit this page** button. You'll be redirected to your Github account.
3. Github will ask you to fork our repository. Click on **Fork this repository**.
3. Make the changes. 
4. Click on **Propose changes**. 
5. Done. Your changes will be reviewed by our admins!

## Adding a Sidebar Category

Sidebar categories are defined in `website/sidebars.json`. Giving a category a `link` makes its label and its breadcrumb clickable.

- To link a category to an existing landing page, use `"link": { "type": "doc", "id": "<doc id>" }`. **Do not also list that doc in `items`.** Docusaurus does not dedupe, so the page would appear twice in the sidebar.
- If the category has no landing page, use `"link": { "type": "generated-index" }`. Docusaurus creates a simple index page for it.
- If a group would hold only one page, don't make it a category. Add the page as a doc item with a `label`, for example `{ "type": "doc", "id": "AddOns/Electrodes/ElectrodesLanding", "label": "Electrodes" }`.

```json
{
  "type": "category",
  "label": "Cyton Board",
  "link": { "type": "doc", "id": "Cyton/CytonLanding" },
  "items": ["Cyton/CytonSpecs", "Cyton/CytonDataFormat"]
}
```

Run `npm run check:sidebar` from the `website` folder to catch duplicates. It also runs on every pull request.

## Major Changes

If you'd like to make a major change, such as adding a new document, follow the steps on our [Docs Wiki](https://github.com/OpenBCI/Documentation/wiki/Making-Changes-to-OpenBCI-Documentation). 


