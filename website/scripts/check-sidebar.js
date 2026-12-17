const sidebars = require("../sidebars.json");

const placesByDocId = new Map();

const record = (docId, place) => {
  if (!placesByDocId.has(docId)) placesByDocId.set(docId, []);
  placesByDocId.get(docId).push(place);
};

const walk = (items, trail) => {
  for (const item of items) {
    const where = trail.join(" > ");
    if (typeof item === "string") {
      record(item, where);
    } else if (item.type === "doc") {
      record(item.id, where);
    } else if (item.type === "category") {
      const path = [...trail, item.label];
      if (item.link?.type === "doc") {
        record(item.link.id, `${path.join(" > ")} (category link)`);
      }
      walk(item.items, path);
    }
  }
};

Object.entries(sidebars).forEach(([name, items]) => walk(items, [name]));

const errors = [...placesByDocId]
  .filter(([, places]) => places.length > 1)
  .map(([docId, places]) => `"${docId}" appears ${places.length} times: ${places.join("; ")}`);

if (errors.length > 0) {
  console.error("Sidebar check failed. Each doc may appear only once:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("Sidebar check passed.");
