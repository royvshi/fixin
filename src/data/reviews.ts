import type { Review } from "@/types";

const names = ["Aarti S.", "Rohan M.", "Priya K.", "Vikram T.", "Sneha R.", "Ankit J.", "Meera N.", "Karan B.", "Divya P.", "Sahil G.", "Neha A.", "Arjun D.", "Pooja V.", "Rahul C.", "Ishita L.", "Manish O.", "Tanvi H.", "Nikhil W.", "Ritu F.", "Aditya E.", "Kavya I.", "Siddharth U.", "Shreya Y.", "Varun Z.", "Nandini Q.", "Harsh X.", "Simran B.", "Deepak R.", "Anjali M.", "Gaurav S.", "Tara K.", "Yash P.", "Lavanya T.", "Kunal J.", "Bhavna D.", "Om N."];
const texts = [
  "Arrived exactly on time and was extremely polite. The result was better than what I usually get outside.",
  "Very professional. Explained every step before starting and cleaned up everything afterwards.",
  "Good service overall. Took about fifteen minutes longer than the stated time but the quality was worth it.",
  "Third time booking and the consistency is what keeps me coming back. Same quality every single visit.",
  "Hygiene was top notch – sealed products, disposable sheets, and all tools sanitised in front of me.",
  "Decent experience. The professional was skilled but I had to remind them about one of the items in my booking.",
  "Absolutely loved it. I had guests coming over the same evening and everything was done with time to spare.",
  "Fair pricing and no upselling at all. The quote I saw in the app is exactly what I paid.",
  "The professional noticed an issue I hadn't even mentioned and fixed it without charging extra. Rare to see this.",
  "Okay service. Did the job, but I expected a bit more attention to detail for the price.",
  "Booked at 8 in the morning and had someone at my door by 9. Super convenient for working people.",
  "Polite, quick and very neat work. My parents were impressed and they are not easy to please!",
];
const areas = ["Sector 63", "Indirapuram", "Hauz Khas", "Cyber City", "Dwarka", "Vasant Kunj"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const reviews: Review[] = names.map((name, i) => ({
  id: `r${i + 1}`,
  name,
  date: `${months[(11 - i + 36) % 12]} ${28 - ((i * 5) % 27)}, ${i < 12 ? 2026 : 2025}`,
  rating: [5, 5, 4, 5, 5, 3, 5, 4, 5, 3, 5, 5][i % 12],
  text: texts[i % texts.length] + (i % 5 === 0 ? " Would definitely recommend to friends and family, and I have already booked my next appointment for the coming month." : ""),
  area: areas[i % areas.length],
  frequent: i % 3 === 0,
}));
