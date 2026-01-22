import { useState } from "react";
import Button from "../Button";
import DropDown from "../DropDown";
import TextField from "../TextField";
import "./Form.css";

const Form = (props) => {

  const [nome, setNome] = useState("");
  const [cargo, setCargo] = useState("");
  const [imagem, setImagem] = useState("");
  const [time, setTime] = useState("");

  const onSave = (event) => {
    event.preventDefault();

    const colaborador = {
      nome: nome,
      cargo: cargo,
      imagem: imagem,
      time: time
    }

    props.onCreate(colaborador);

    setNome("");
    setCargo("");
    setImagem("");
    setTime("");
  };

  return (
    <section className="form">
      <form onSubmit={onSave}>

        <h2>Preencha os dados para criar o card do colaborador.</h2>

        <TextField
          required={true}
          label="Nome"
          placeholder="Digite o seu nome"
          value={nome}
          onChange={(value) => setNome(value)}
        />
        <TextField
          required={true}
          label="Cargo"
          placeholder="Digite o seu cargo"
          value={cargo}
          onChange={(value) => setCargo(value)}
        />
        <TextField
          label="Imagem"
          placeholder="Informe o endereço da imagem"
          value={imagem}
          onChange={(value) => setImagem(value)}
        />
        <DropDown
          required={true}
          label="Time"
          items={props.teamNames}
          value={time}
          onChange={(value) => setTime(value)}
        />

        <Button>Criar card</Button>
      </form>
    </section>
  );
};

export default Form;
