import Image from "next/image";
import styles from "./page.module.css";
import Planet from "./planet";
export default function Home() {
  const orgs =[
  {
    "name": "Greenpeace",
    "website": "https://www.greenpeace.org"
  },
  {
    "name": "World Wide Fund for Nature (WWF)",
    "website": "https://www.worldwildlife.org"
  },
  {
    "name": "Sierra Club",
    "website": "https://www.sierraclub.org"
  },
  {
    "name": "The Nature Conservancy",
    "website": "https://www.nature.org"
  },
  {
    "name": "United Nations Environment Programme (UNEP)",
    "website": "https://www.unep.org"
  },
  {
    "name": "Friends of the Earth",
    "website": "https://foe.org"
  },
  {
    "name": "Conservation International",
    "website": "https://www.conservation.org"
  },
  {
    "name": "Rainforest Alliance",
    "website": "https://www.rainforest-alliance.org"
  },
  {
    "name": "Earthwatch",
    "website": "https://earthwatch.org"
  },
  {
    "name": "National Audubon Society",
    "website": "https://www.audubon.org"
  },
  {
    "name": "World Resources Institute (WRI)",
    "website": "https://www.wri.org"
  },
  {
    "name": "Environmental Defense Fund (EDF)",
    "website": "https://www.edf.org"
  },
  {
    "name": "Oceana",
    "website": "https://oceana.org"
  },
  {
    "name": "Natural Resources Defense Council (NRDC)",
    "website": "https://www.nrdc.org"
  },
  {
    "name": "Carbon Trust",
    "website": "https://www.carbontrust.com"
  },
  {
    "name": "Global Footprint Network",
    "website": "https://www.footprintnetwork.org"
  }
]

 
  const environmentalActions= [
    {
      "category": "Reduce Waste",
      "actions": [
        "Use reusable shopping bags instead of single-use plastic bags.",
        "Avoid products with excessive packaging.",
        "Carry a reusable water bottle and coffee cup.",
        "Say no to plastic straws, cutlery, and disposable plates."
      ]
    },
    {
      "category": "Save Energy",
      "actions": [
        "Turn off lights and unplug devices when not in use.",
        "Switch to LED bulbs for long-term energy savings.",
        "Use energy-efficient appliances (look for ENERGY STAR label).",
        "Dry clothes on a clothesline instead of using a dryer when possible."
      ]
    },
    {
      "category": "Conserve Water",
      "actions": [
        "Fix leaky faucets and pipes immediately.",
        "Install low-flow showerheads and faucet aerators.",
        "Turn off the tap while brushing your teeth or shaving.",
        "Water your garden early in the morning or late in the evening to reduce evaporation."
      ]
    },
    {
      "category": "Sustainable Transport",
      "actions": [
        "Walk, bike, or use public transport for short trips.",
        "Carpool with colleagues or friends to reduce emissions.",
        "Combine errands into one trip to minimize driving.",
        "Maintain your vehicle regularly for better fuel efficiency."
      ]
    },
    {
      "category": "Eco-Friendly Consumption",
      "actions": [
        "Buy local and seasonal produce to lower your carbon footprint.",
        "Reduce meat consumption, especially beef and lamb.",
        "Choose products with minimal or recyclable packaging.",
        "Support brands that prioritize sustainability and ethical practices."
      ]
    }
  ]

  return (
    <div className="home">
      <div className="intro">
        <Planet/>
        <nav>
          <a><h1>logo</h1></a>
          <a href="https://www.instagram.com/moustafa_shokry0/">contact</a>
          
        </nav>
        <div className="content ">
          <div >
            <h1 >
              Protecting the environment today <br/>is the only way to secure a livable tomorrow.”
            </h1>
            <section className="disc ">
              Protecting the environment is essential for the well-being of our planet and future generations. When we take care of nature, we safeguard our health, our resources, and the balance that supports all life. Pollution, waste, and careless habits slowly damage the world we depend on, but simple actions—like saving water, reducing plastic, and respecting natural spaces—can create real change. Every person has a responsibility to act, because the future of the Earth depends on the choices we make today.
            </section>
          </div>
        </div>
      </div>
      <div className="actions">
        {environmentalActions.map((item,i)=>{
          return<span key={i}>
          <h3 key={i} >{item.category}</h3>
          {item.actions.map((it,ii)=>{
            return<div
             key={ii} 
             className="card box2 ">{it}</div>
          })}</span> 
        })}
      </div>

      <h4>health environment nations</h4>
      <div className="sol">
        {
          orgs.map((item,i)=>{
            return <div key={i} className="card box">
                <div className="title">{item.name}</div>
                <a href={item.website}>visite there wbsite</a>
              </div>
          })
        }
      </div>
    </div>
  );
}
