import Colaborador from "../Colaborador";
import "./Team.css";

const Team = ({ team, colaboradores, onDelete, changeColor, onFavorite }) => {
  const teamCss = {
    backgroundImage: "url(/images/fundo.png)",
    backgroundColor: team.color + 40,
  };

  return colaboradores.length > 0 ? (
    <section className="team" style={teamCss}>
      <input
        value={team.color}
        onChange={(event) => changeColor(event.target.value, team.id)}
        type="color"
        className="input-color"
      />

      <h3 style={{ borderColor: team.color }}>{team.name}</h3>

      <div className="colaboradores">
        {colaboradores.map((colaborador) => {
          return (
            <Colaborador
              key={colaborador.nome}
              colaborador={colaborador}
              backgroundColor={team.color}
              onDelete={onDelete}
              onFavorite={onFavorite}
            />
          );
        })}
      </div>
    </section>
  ) : (
    ""
  );
};

export default Team;
