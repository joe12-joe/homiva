import { ref, onMounted } from "vue";
import { supabase, isSupabaseConfigured } from "./supabase.js";

export const staticPosts = [
  {
    id: 1,
    title: "10 Spring Cleaning Tips for Nairobi Homes",
    category: "Tips",
    date: "Jun 12, 2026",
    readTime: "4 min read",
    excerpt:
      "A practical, room-by-room checklist to refresh your home in a weekend - without breaking a sweat or your budget.",
    content: [
      "Spring is the perfect time to hit reset on your home. Here's how to tackle the whole house without getting overwhelmed.",
      "",
      "## Start with a plan",
      "Walk through each room and make a short list before you start. Working from top to bottom - ceilings, walls, then floors - keeps dust from undoing your work.",
      "",
      "## Declutter first",
      "Cleaning around clutter is wasted effort. Clear surfaces, donate what you no longer use, and store the rest before you pick up a cloth.",
      "",
      "- Set a 15-minute timer per room",
      "- Group similar items as you declutter",
      "- Use one box for keep / donate / toss",
      "",
      "## Focus on high-touch spots",
      "Door handles, light switches, and remote controls hide the most germs. A quick disinfect there goes a long way.",
      "",
      "## Let HOMIVA handle the deep clean",
      "After your quick tidy, book a HOMIVA deep clean and our trained team will take care of the rest - [book in under a minute](https://homiva.com/#book)."
    ].join("\n")
  },
  {
    id: 2,
    title: "Why Eco-Friendly Cleaning Matters for Your Family",
    category: "Guides",
    date: "May 3, 2026",
    readTime: "3 min read",
    excerpt:
      "Conventional cleaning products can leave residues that irritate skin and lungs. Here's why green products are the safer choice.",
    content: [
      "Every surface in your home touches your family. The products you clean with should never put them at risk.",
      "",
      "> Children and pets are especially sensitive to the residues left behind by harsh chemical cleaners.",
      "",
      "## The benefits of going green",
      "",
      "- Gentler on skin, eyes, and airways",
      "- Safer for children and pets",
      "- Kinder to the environment",
      "- No harsh chemical smells left behind",
      "",
      "## What HOMIVA uses",
      "All of our teams use eco-friendly, biodegradable products that are tough on grime but gentle on your home - and we're fully insured and trained on safe handling.",
      "",
      "## Making the switch",
      "You don't need a full product overhaul. Start with the cleaners you use most - kitchen, bathroom, and floors - and swap in certified green alternatives."
    ].join("\n")
  },
  {
    id: 3,
    title: "Deep Cleaning vs Regular Cleaning: What's the Difference?",
    category: "Guides",
    date: "Apr 21, 2026",
    readTime: "5 min read",
    excerpt:
      "Not sure whether you need a weekly tidy or a full transformation? We break down both so you can pick the right service.",
    content: [
      "Regular and deep cleaning sound similar, but they're very different services. Here's what sets them apart.",
      "",
      "## Regular cleaning",
      "Your routine upkeep - dusting, vacuuming, mopping, and keeping surfaces tidy. Perfect for maintaining a home that's already in good shape.",
      "",
      "- Weekly or bi-weekly visits",
      "- Focus on visible surfaces",
      "- Keeps your home consistently fresh",
      "",
      "## Deep cleaning",
      "A top-to-bottom intensive clean that reaches every nook, cranny, and neglected surface.",
      "",
      "- Baseboards, door frames, and vents",
      "- Inside cabinets, drawers, and appliances",
      "- Grout, tile, and stubborn stains",
      "- Hard-to-reach areas and high dust zones",
      "",
      "## How often should you deep clean?",
      "Most homes benefit from a deep clean every 3-6 months, with regular visits in between. Families with kids or pets may want it more often.",
      "",
      "> Not sure what you need? [Request a free quote](https://homiva.com/#contact) and we'll recommend the perfect package."
    ].join("\n")
  },
  {
    id: 4,
    title: "5 Signs Your Mattress Needs a Professional Clean",
    category: "Health",
    date: "Mar 8, 2026",
    readTime: "3 min read",
    excerpt:
      "You spend a third of your life on your mattress. If you've noticed any of these signs, it's time for a refresh.",
    content: [
      "We wash our sheets weekly, but the mattress underneath rarely gets attention. Over time it becomes a magnet for dust mites, allergens, and odors.",
      "",
      "## Watch for these 5 signs",
      "",
      "1. You wake up sneezing or congested",
      "2. There are visible stains or discoloration",
      "3. Your mattress has a musty or stale smell",
      "4. You have asthma or allergies that worsen at night",
      "5. It's been more than 6 months since its last deep clean",
      "",
      "## Why professional steam cleaning helps",
      "Steam cleaning reaches deep into the fabric, lifting dust mites, allergens, and bacteria that vacuuming alone can't remove - leaving you with fresher, healthier sleep.",
      "",
      "> Our mattress cleaning service is quick, safe, and uses eco-friendly products."
    ].join("\n")
  }
];

export const posts = ref(staticPosts);

export async function loadPosts() {
  if (!isSupabaseConfigured() || !supabase) return;
  try {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("id, title, category, date, read_time, excerpt, content")
      .order("sort", { ascending: true })
      .limit(20);
    if (!error && data && data.length > 0) {
      posts.value = data.map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        date: p.date,
        readTime: p.read_time,
        excerpt: p.excerpt,
        content: p.content
      }));
    }
  } catch (e) {
    console.error("Supabase posts fetch failed:", e);
  }
}

export function usePosts() {
  onMounted(loadPosts);
  return { posts };
}
