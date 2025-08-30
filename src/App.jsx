import "./App.css";
import ProfileCard from "./components/ProfileCard.jsx";

import desmond from "./assets/desmond.jpg";
import faith from "./assets/faith.jpg";
import fater from "./assets/fater.jpg";

function App() {
    const people = [
      {
        name: "Amua Desmond",
        image: desmond,
        description: "Tech enthusiast and aspiring full stack developer from Gboko, Benue state. Loves football and jollof rice.",
      },
      {
        name: "Faith Chiangi",
        image: faith,
        description: "UI/UX designer. Creative thinker with a love for design and communication who believes in building meaningful user experiences.",
      },
      {
        name: "Fater Kuhwa",
        image: fater,
        description: "A backend developer from Makurdi, Benue state. Loves gaming and coding.",
      },
    ];

    return (
      <main className="app">
        <h1>Team Profiles</h1>

        <section className="grid">
          {people.map((p, i) => (
            <ProfileCard key={i} {...p} />
          ))}
        </section>
      </main>
    );
}

export default App;