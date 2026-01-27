import { useState } from "react";
import Button from "../Button";
import DropDown from "../DropDown";
import Field from "../Field";
import { v4 as uuidv4 } from "uuid";
import "./Form.css";

const Form = ({ onCreateColaborador, teamNames, onCreateTeam }) => {

  const [nome, setNome] = useState("");
  const [cargo, setCargo] = useState("");
  const [imagem, setImagem] = useState("");
  const [time, setTime] = useState("");
  const [nomeTime, setNomeTime] = useState("");
  const [corTime, setCorTime] = useState("");

  const onSaveColaborador = (event) => {
    event.preventDefault();

    const colaborador = {
      id: uuidv4(),
      nome: nome,
      cargo: cargo,
      imagem: imagem,
      time: time,
      favorito: false
    }

    onCreateColaborador(colaborador);

    setNome("");
    setCargo("");
    setImagem("");
    setTime("");
  };

  const onSaveTeam = (event) => {
    event.preventDefault();

    const team = {
      id: uuidv4(),
      name: nomeTime,
      color: corTime,
    };

    onCreateTeam(team);

    setNomeTime("");
    setCorTime("");
  }

  return (
    <section className="form-container">
      <form className="form" onSubmit={onSaveColaborador}>

        <h2>Preencha os dados para criar o card do colaborador.</h2>

        <Field
          required={true}
          label="Nome"
          placeholder="Digite o seu nome"
          value={nome}
          onChange={(value) => setNome(value)}
        />
        <Field
          required={true}
          label="Cargo"
          placeholder="Digite o seu cargo"
          value={cargo}
          onChange={(value) => setCargo(value)}
        />
        <Field
          label="Imagem"
          placeholder="Informe o endereço da imagem"
          value={imagem}
          onChange={(value) => setImagem(value)}
        />
        <DropDown
          required={true}
          label="Time"
          items={teamNames}
          value={time}
          onChange={(value) => setTime(value)}
        />

        <Button>Criar card</Button>
      </form>

      <form className="form" onSubmit={onSaveTeam}>

        <h2>Preencha os dados para criar um novo time.</h2>

        <Field
          required
          label="Nome"
          placeholder="Digite o nome do time"
          value={nomeTime}
          onChange={(value) => setNomeTime(value)}
        />
        <Field
          required
          type="color"
          label="Cor"
          placeholder="Digite a cor do time"
          value={corTime}
          onChange={(value) => setCorTime(value)}
        />

        <Button>Criar um novo time</Button>
      </form>
    </section>
  );
};

export default Form;
