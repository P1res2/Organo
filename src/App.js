import { useState } from "react";
import Banner from "./components/Banner";
import Form from "./components/Form";
import Team from "./components/Team";
import Footer from "./components/Footer";

function App() {
  const teams = [
    {
      name: "Programação",
      primaryColor: "#82CFFA",
      secondaryColor: "#E8F8FF",
    },
    {
      name: "Valorant",
      primaryColor: "#E06B69",
      secondaryColor: "#FDE7E8",
    },
    {
      name: "CS 2",
      primaryColor: "#FFBA05",
      secondaryColor: "#FFF5D9",
    },
    {
      name: "Minecraft",
      primaryColor: "#57C278",
      secondaryColor: "#D9F7E9",
    },
  ];

  const [colaboradores, setColaboradores] = useState([]);

  const onCreateColaborador = (colaborador) => {
    setColaboradores([...colaboradores, colaborador]);
  };

  return (
    <div className="App">
      <Banner/>

      <Form
        teamNames={teams.map((team) => team.name)}
        onCreate={(colaborador) => onCreateColaborador(colaborador)}
      />

      {teams.map((team) => (
        <Team
          key={team.name}
          nome={team.name}
          primaryColor={team.primaryColor}
          secondaryColor={team.secondaryColor}
          colaboradores={colaboradores.filter(
            (colaborador) => colaborador.time === team.name,
          )}
        />
      ))}

      <Footer/>
    </div>
  );
}

export default App;
