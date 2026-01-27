import { useState } from "react";
import Banner from "./components/Banner";
import Form from "./components/Form";
import Team from "./components/Team";
import Footer from "./components/Footer";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [teams, setTeams] = useState([
    {
      id: uuidv4(),
      name: "Programação",
      color: "#82cefa",
    },
    {
      id: uuidv4(),
      name: "Valorant",
      color: "#E06B69",
    },
    {
      id: uuidv4(),
      name: "CS 2",
      color: "#FFBA05",
    },
    {
      id: uuidv4(),
      name: "Minecraft",
      color: "#57C278",
    },
  ]);

  const inicial = [
    {
      id: uuidv4(),
      nome: "Gabriel Pires",
      cargo: "Estágiario",
      imagem: "https://github.com/p1res2.png",
      time: "Programação",
      favorito: false,
    },
  ];

  const [colaboradores, setColaboradores] = useState(inicial);

  const onCreateColaborador = (colaborador) => {
    setColaboradores([...colaboradores, colaborador]);
  };

  const onCreateTeam = (team) => {
    setTeams([...teams, team]);
  };

  const deleteColaborador = (id) => {
    const colaborador = colaboradores.find(
      (colaborador) => colaborador.id === id,
    );

    if (!colaborador.favorito) {
      setColaboradores(
        colaboradores.filter((colaborador) => colaborador.id !== id),
      );
    }
  };

  const changeTeamColor = (color, id) => {
    setTeams(
      teams.map((team) => {
        if (team.id === id) {
          team.color = color;
        }
        return team;
      }),
    );
  };

  const favorite = (id) => {
    setColaboradores(
      colaboradores.map((colaborador) => {
        if (colaborador.id === id) colaborador.favorito = !colaborador.favorito;
        return colaborador;
      }),
    );
  };

  return (
    <div className="App">
      <Banner />

      <Form
        teamNames={teams.map((team) => team.name)}
        onCreateColaborador={(colaborador) => onCreateColaborador(colaborador)}
        onCreateTeam={(team) => onCreateTeam(team)}
      />

      <section className="teams">
        {teams.map((team) => (
          <Team
            key={team.name}
            team={team}
            colaboradores={colaboradores.filter(
              (colaborador) => colaborador.time === team.name,
            )}
            onDelete={deleteColaborador}
            changeColor={changeTeamColor}
            onFavorite={favorite}
          />
        ))}
      </section>

      <Footer />
    </div>
  );
}

export default App;
