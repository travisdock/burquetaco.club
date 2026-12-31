// Draws the event lists and photo grid from events.js and photos.js.
const $ = (id) => document.getElementById(id);

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

// Dates are handled as plain calendar days so they never shift by time zone.
const format = (date, options) =>
  new Date(date + "T00:00:00Z").toLocaleDateString("en-US", { timeZone: "UTC", ...options });
const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Denver" });
const mapLink = (e) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${e.venue}, ${e.address}, New Mexico`);
const when = (e, options) => [format(e.date, options), e.time?.replace(" ", "\u00a0")].filter(Boolean).join(", ");

const SHELL = '<svg viewBox="0 0 149 105" preserveAspectRatio="none" aria-hidden="true"><path d="M132.7 104C140 95.200 144.700 84.500 145.700 72.700C148.700 38.100 119 7.200 79.200 3.700C39.500 .3 4.800 25.500 1.700 60.200C.3 76.600 6.200 92.200 17.100 104.400Z"/></svg>';

function eventItem(e) {
  const shell = el("div", { className: "shell", innerHTML: SHELL });
  shell.setAttribute("aria-hidden", "true");
  shell.append(
    el("span", {}, format(e.date, { month: "short" })),
    el("span", { className: "day" }, format(e.date, { day: "numeric" }))
  );
  const info = el("div", {},
    el("h4", {}, e.venue),
    el("p", {}, when(e, { weekday: "long", month: "long", day: "numeric", year: "numeric" }))
  );
  if (e.address) info.append(el("p", {}, el("a", { href: mapLink(e) }, e.address)));
  if (e.note) info.append(el("p", {}, e.note));
  return el("li", {}, shell, info);
}

const sorted = [...EVENTS].sort((a, b) => a.date.localeCompare(b.date));
const upcoming = sorted.filter((e) => e.date >= today);
const past = sorted.filter((e) => e.date < today).reverse();

// The orange banner at the top of the page
const ticket = el("div", { className: "ticket" });
const next = upcoming[0];
ticket.append(
  el("p", {}, next?.date === today ? "Today" : "Next up"),
  el("p", { className: "venue" }, next ? next.venue : "Date coming soon")
);
if (next) {
  ticket.append(el("p", {}, when(next, { weekday: "long", month: "long", day: "numeric" })));
  if (next.address) ticket.append(el("p", {}, el("a", { href: mapLink(next) }, next.address)));
  if (next.note) ticket.append(el("p", {}, next.note));
}
$("next").append(ticket);

if (upcoming.length) {
  $("upcoming").append(el("ul", { className: "list soon" }, ...upcoming.map(eventItem)));
} else {
  $("upcoming").append(el("p", { className: "empty" },
    "The next date isn’t set yet. ",
    el("a", { href: "https://www.instagram.com/burquetacoclub/" }, "Follow us on Instagram"),
    " to hear first."));
}
$("past").append(el("ul", { className: "list" }, ...past.map(eventItem)));

$("photos").classList.toggle("solo", PHOTOS.length === 1);
$("gallery").append(...PHOTOS.map((p) => {
  const figure = el("figure", {}, el("img", { src: "photos/" + p.file, alt: p.alt, loading: "lazy", width: 1200, height: 1200 }));
  if (p.caption) figure.append(el("figcaption", {}, p.caption));
  return el("li", {}, figure);
}));
