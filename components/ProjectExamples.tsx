import Image from "next/image";

const slide = {
  name: "The Urban Slide",
  link: "https://theurbanslide.com/",
  action: "Read the host testimonials",
  place: "Fredericksburg, VA",
  year: "2018",
  caption: "Urban Slide series · Scott McMichael",
  photo: "/field/urban-slide.jpg",
  alt: "A rider splashes into the landing pool at The Urban Slide",
  story: "Our founders ran SlideFXBG with the city through Kodiak Events. The city sold out its public tickets for two-hour sessions with unlimited rides.",
  result: "$72,500 in gross revenue",
  detail: "The city reported $32,500 in ticket sales and $40,000 from eight sponsors. SlideFXBG returned in 2019.",
};

const lights = {
  name: "Lake Austin Lights",
  link: "https://lakeaustinlights.com/",
  action: "Explore the cruise",
  place: "Austin, TX",
  year: "2024",
  caption: "Lake Austin Lights · 2025 season",
  photo: "/events/lake-austin-lights/hero.jpg",
  alt: "A floating tunnel of colored lights reflected on Lake Austin",
  story: "Shawn Smith and his Austin Rental Boats team gave families a reason to get on the lake in winter. Captains took guests through floating tunnels of holiday lights.",
  result: "25,000+ first-season guests",
  detail: "Shawn reported the turnout in VoyageAustin. The winter schedule also kept captains working beyond the summer season.",
};

const run = {
  name: "The Graffiti Run",
  link: "https://uh.edu/class/hhp/_docs/newsletters-pdf/2013_spring_HHPToday.pdf#page=4",
  action: "Read the university recap (PDF)",
  place: "Houston, TX",
  year: "2012",
  caption: "Graffiti Run series · Scott McMichael",
  photo: "/field/graffiti-run.jpg",
  alt: "Graffiti Run participants celebrate together covered in bright powder",
  story: "Our team brought a 5K to the University of Houston. Color stations along the campus route gave students, staff and neighbors a reason to run together.",
  result: "4,000+ participants",
  detail: "The university reported the turnout and a donation from the run to its undergraduate scholarship fund.",
};

const boats = {
  name: "Donut boats at Mozart’s",
  link: "https://austinrentalboats.com/donut-boat-rentals/",
  action: "See how the rentals work",
  place: "Austin, TX",
  year: "Lake Austin",
  caption: "Mozart’s Coffee Roasters · Waterfront view",
  photo: "/field/mozarts-lights.jpg",
  alt: "The waterfront at Mozart’s Coffee Roasters illuminated for the holidays",
  story: "At Mozart’s Coffee Roasters, the team ran electric boat rentals from the dock. During the holidays, guests could see the waterfront lights from the lake.",
  result: "Up to 30 guests at a time",
  detail: "The first year’s fleet had three boats, each with space for ten people around a central table.",
};

const home = [slide, lights, run];
const consulting = [
  {
    ...slide,
    story: "For SlideFXBG, our founders helped the city plan timed entry around a street closure. The city also set aside passes for neighbors who would lose vehicle access for the day.",
    detail: "Eight sponsors contributed $40,000 and tickets brought in $32,500, according to the city’s event report.",
  },
  {
    ...lights,
    story: "Shawn’s crew at Austin Rental Boats added a winter schedule to a summer business. Shared tickets and private charters let families and large groups book the same route.",
    detail: "The winter program kept captains working beyond the usual rental season, according to founder Shawn Smith.",
  },
  boats,
];

export default function ProjectExamples({ planning = false }: { planning?: boolean }) {
  return (
    <div className="g3" style={{ marginTop: 36, gap: "36px 24px" }}>
      {(planning ? consulting : home).map(project => (
        <article key={project.name} style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
          <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", aspectRatio: "3 / 2", background: "#F4F6F8" }}>
            <Image src={project.photo} alt={project.alt} fill sizes="(max-width: 760px) 94vw, (max-width: 1280px) 31vw, 384px" style={{ objectFit: "cover" }} />
          </div>
          <div style={{ marginTop: 6, fontSize: 12, color: "#5B6878" }}>{project.caption}</div>
          <div style={{ marginTop: 15, fontSize: 13, fontWeight: 700, color: "#1759B3" }}>{project.place} · {project.year}</div>
          <h3 style={{ margin: "4px 0 0", fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}>{project.name}</h3>
          <p style={{ margin: "6px 0 18px", fontSize: 15 }}>{project.story}</p>
          <div style={{ marginTop: "auto", borderTop: "1px solid #D6E0EC", paddingTop: 14 }}>
            <strong style={{ fontSize: 18, color: "#1759B3", lineHeight: 1.3 }}>{project.result}</strong>
            <p style={{ margin: "4px 0 0", fontSize: 14 }}>{project.detail}</p>
          </div>
          <a style={{ display: "inline-block", fontWeight: 700, color: "#1759B3", fontSize: 14, marginTop: 14, textDecoration: "underline", textUnderlineOffset: 4 }} href={project.link}>{project.action}<span aria-hidden="true"> ↗</span></a>
        </article>
      ))}
    </div>
  );
}
