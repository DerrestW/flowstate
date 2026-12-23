import CategoryPage from "@/components/CategoryPage";
export default function EventsPage() {
  return <CategoryPage
    headline="Events we produce"
    subline="We plan and staff races, festivals, street slides and community fundraisers."
    heroImg="/field/race-start.jpg"
    heroAlt="Runners leaving the start line at The Graffiti Run"
    formTitle="BRING AN EVENT TO YOUR CITY"
    items={[
      { title:"Urban Slide", href:"/events/urban-slide", cat:"EVENT", img:"/email/slide-aerial.jpg", color:"#1D6FE0", tagline:"A waterslide through downtown", desc:"We fit a modular waterslide to your street and plan timed entry for riders.", includes:["Full permitting","Traffic control","Day-of ops","Insurance"] },
      { title:"Mud Runs", href:"/events/mud-runs", cat:"EVENT", img:"/field/mighty-mud-dash.jpg", color:"#8A6A1F", tagline:"Get dirty. Get loud.", desc:"Obstacle course mud run productions from course design to operations.", includes:["Course design","Timing","Staffing","Branding"] },
      { title:"Color / Graffiti Runs", href:"/events/color-runs", cat:"EVENT", img:"/field/graffiti-run.jpg", color:"#BE185D", tagline:"Every finish line is a canvas", desc:"5K color powder runs that turn your city into a living rainbow.", includes:["Color stations","Timing","Start/finish","Photography"] },
      { title:"5K / Marathons", href:"/events/5k-marathons", cat:"EVENT", img:"/img-color-run-2.png", color:"#6D28D9", tagline:"Community at full speed", desc:"Professionally timed and managed 5K events for any cause or city.", includes:["Certified timing","Course setup","Staffing","Medal ceremony"] },
      { title:"Triathlons", href:"/events/triathlons", cat:"EVENT", img:"/img-triathlon.png", color:"#1D6FE0", tagline:"Swim, bike, run — fully managed", desc:"Full triathlon productions including transition zones, water safety, and timing.", includes:["Water safety","Transition zones","Bike course","Timing"] },
      { title:"Conventions", href:"/events/conventions", cat:"EVENT", img:"/img-convention.png", color:"#1D6FE0", tagline:"Where ideas meet scale", desc:"Full convention production — floor management, vendor coordination, and logistics.", includes:["Floor planning","Vendor mgmt","A/V","Registration"] },
      { title:"Trade Shows", href:"/events/trade-shows", cat:"EVENT", img:"/img-trade-show.png", color:"#6D28D9", tagline:"Your brand on the floor", desc:"Trade show operations, booth coordination, and attendee experience.", includes:["Booth setup","Traffic flow","Staffing","Logistics"] },
      { title:"Fundraising event management", href:"/events/fundraisers", cat:"EVENT", img:"/email/slide-arches.jpg", color:"#C2410C", tagline:"A street slide, charity run or community festival for your cause.", desc:"We help nonprofits plan costs, coordinate sponsors and manage the event.", includes:["Budget","Sponsors","Tickets","Volunteers"] },
    ]}
  />;
}
