// toggle.js: fills a feed list with its popular items, or its latest when there is no popular list

function fillFeed(selector, items, render) {
  const container = document.querySelector(selector);
  if (!container) return;
  container.replaceChildren(...items.map(render));
  container.classList.remove('skeleton');
}

// Feeds are { latest, popular }; older feeds.json files were a plain array
function feedLists(feed) {
  if (Array.isArray(feed)) return { latest: feed, popular: [] };
  return { latest: feed?.latest || [], popular: feed?.popular || [] };
}

export function fillToggledFeed(key, feed, render) {
  const lists = feedLists(feed);
  fillFeed(`[data-feed="${key}"]`, lists.popular.length ? lists.popular : lists.latest, render);
}
