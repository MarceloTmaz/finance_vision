import PropTypes from 'prop-types';
import styles from './TransactionCard.module.css'; // Importação do módulo

function TransactionCard({ descricao, valor, tipo, categoria }) {
  
  const classeCor = tipo === 'Entrada' ? styles.entrada : styles.saida;

  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <span className={styles.description}>{descricao}</span>
        <span className={styles.category}>{categoria}</span>
      </div>
      
      
      <span className={`${styles.value} ${classeCor}`}>
        {tipo === 'Entrada' ? '+ ' : '- '} 
        R$ {Number(valor).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
      </span>
    </div>
  );
}

TransactionCard.propTypes = {
  descricao: PropTypes.string.isRequired,
  valor: PropTypes.number.isRequired,
  tipo: PropTypes.oneOf(['Entrada', 'Saída']).isRequired,
  categoria: PropTypes.string.isRequired
};

export default TransactionCard;