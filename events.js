// EVENTS: add new ones anywhere in this list, then save. That's it!
// The site sorts them and moves each one to "Past" the day after it happens.
//
//   date:    "YYYY-MM-DD"          (required)
//   time:    "6:30 pm"             (social hour start)
//   venue:   "El Paisa Taquería"   (required)
//   address: "820 Bridge Blvd SW"  (becomes a map link)
//   note:    anything extra        (optional)
//
// Copy this, remove the slashes, and fill it in:
//   { date: "2027-02-16", time: "6:30 pm", venue: "", address: "", note: "" },

const EVENTS = [
  { date: "2027-01-19", time: "6:30 pm", venue: "La Reforma", address: "8900 San Mateo Blvd NE", note: "Nonprofit theme: housing and homelessness." },
  { date: "2026-12-15", time: "6:30 pm", venue: "El Paisa Taquería", address: "820 Bridge Blvd SW", note: "Cash-only venue." },
  { date: "2026-11-17", time: "6:30 pm", venue: "Cali Burrito Co.", address: "6261 Riverside Plaza", note: "" },
  { date: "2026-10-20", time: "6:30 pm", venue: "Sanchez Tacos at 505 Central Food Hall", address: "505 Central Ave NW", note: "" },
  { date: "2026-08-18", time: "6:30 pm", venue: "Casa Taco", address: "5801 Academy Rd NE", note: "Nonprofit theme: arts & culture." },
  { date: "2026-07-21", time: "6:30 pm", venue: "Los Pookies", address: "5626 Menaul Blvd NE", note: "" },
  { date: "2026-06-27", time: "9:30 am", venue: "Mañana Taco at Little Bear Coffee", address: "3123 Central Ave NE", note: "Breakfast tacos and coffee." },
  { date: "2026-05-19", time: "6:30 pm", venue: "Tako Ten", address: "12501 Candelaria Rd NE", note: "" },
  { date: "2026-03-11", time: "6:30 pm", venue: "Calavida Cantina", address: "10200 Corrales Rd", note: "A portion of proceeds pledged to a local nonprofit." },
  { date: "2026-02-17", time: "6:30 pm", venue: "Taco Cabana", address: "6500 San Mateo Blvd NE", note: "" },
  { date: "2026-01-27", time: "6:30 pm", venue: "La Reforma", address: "8900 San Mateo Blvd NE", note: "Benefiting United Way." },
  { date: "2025-12-13", time: "12 pm", venue: "Barbacoa El Primo", address: "1300 San Mateo Blvd SE", note: "" },
  { date: "2025-10-17", time: "6 pm", venue: "Cafe del Sol", address: "4374 Alexander Blvd NE", note: "Benefiting Animal Humane New Mexico." },
];
