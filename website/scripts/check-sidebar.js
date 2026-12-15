// Fails if a sidebar category links to a doc AND also lists that doc in its items.
// Docusaurus does not dedupe, so the doc would show twice in the sidebar.
// Run with: npm run check:sidebar

const sidebars = require("../sidebars.json");

const errors = [];

const walk = (items, trail) => {
  for (const item of items) {
    if (typeof item !== "object" || item.type !== "category") continue;

    const path = [...trail, item.label];
    const linkedId = item.link && item.link.type === "doc" ? item.link.id : null;

    if (linkedId) {
      const duplicated = item.items.some(
        (child) => child === linkedId || (child.type === "doc" && child.id === linkedId)
      );
      if (duplicated) {
        errors.push(
          `"${path.join(" > ")}" links to "${linkedId}" and also lists it in items. ` +
            `Remove "${linkedId}" from items.`
        );
      }
    }

    walk(item.items, path);
  }
};

Object.entries(sidebars).forEach(([name, items]) => walk(items, [name]));

if (errors.length > 0) {
  console.error("Sidebar check failed:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("Sidebar check passed.");
