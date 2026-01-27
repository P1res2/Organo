import { AiOutlineClose, AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import "./Colaborador.css";

const Colaborador = ({ colaborador, backgroundColor, onDelete, onFavorite }) => {
  const favorite = () => onFavorite(colaborador.id);
  
  const propsFavorite = {
    size: 30,
    onClick: favorite
  };

  return (
    <div className="colaborador">
      <AiOutlineClose size={22} className="delete" onClick={() => onDelete(colaborador.id)} />

      <div className="cabecalho" style={{ backgroundColor: backgroundColor }}>
        <img src={colaborador.imagem} alt={colaborador.nome} />
      </div>

      <div className="rodape">
        <h4>{colaborador.nome}</h4>
        <h5>{colaborador.cargo}</h5>
        <div className="favorite">
          {colaborador.favorito ? <AiFillHeart color="#ff0000" {...propsFavorite}/> : <AiOutlineHeart {...propsFavorite}/>}
        </div>
      </div>
    </div>
  );
};

export default Colaborador;
