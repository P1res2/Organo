import Colaborador from "../Colaborador";
import "./Team.css";

const Team = (props) => {
  const css = { backgroundColor: props.secondaryColor };

  return (
    props.colaboradores.length > 0 ? <section className="team" style={css}>
      <h3 style={{ borderColor: props.primaryColor }}>{props.nome}</h3>

      <div className="colaboradores">
        {props.colaboradores.map((colaborador) => (
          <Colaborador
            key={colaborador.nome}
            nome={colaborador.nome}
            cargo={colaborador.cargo}
            imagem={colaborador.imagem}
            backgroundColor={props.primaryColor}
          />
        ))}
      </div>
    </section>
    : ""
  );
};

export default Team;
