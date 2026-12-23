import CategoryPage from "@/components/CategoryPage";
export default function SeasonalPage() {
  return <CategoryPage
    headline="Seasonal events"
    subline="We produce holiday light shows, outdoor movies and festivals."
    heroImg="/events/lake-austin-lights/hero.jpg"
    heroAlt="A floating tunnel of holiday lights on Lake Austin"
    formTitle="BOOK A SEASONAL EXPERIENCE"
    items={[
      { title:"Crawfish Festivals", href:"/seasonal/crawfish-festival", cat:"SEASONAL", img:"/img-color-run-1.png", color:"#C2410C", tagline:"Full production, full pots", desc:"Complete crawfish festival productions — tents, vendors, live music, staffing, and operations.", includes:["Vendor coordination","Tenting","Music/entertainment","Health permits"] },
      { title:"Light Shows", href:"/seasonal/light-shows", cat:"SEASONAL", img:"/img-light-show.png", color:"#6D28D9", tagline:"The night belongs to us", desc:"Spectacular waterfront and park light show installations with full production support.", includes:["Design","Installation","Nightly operations","Teardown"] },
      { title:"Movies on the Lake", href:"/seasonal/movies-on-the-lake", cat:"SEASONAL", img:"/img-sup-rentals.png", color:"#1D6FE0", tagline:"Cinema reimagined on water", desc:"Floating and lakeside cinema experiences for waterfronts, parks, and venues.", includes:["Screen & sound","Boat coordination","Staff","Concessions support"] },
    ]}
  />;
}
