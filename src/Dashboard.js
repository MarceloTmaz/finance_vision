import { Doughnut, Bar } from 'react-chartjs-2';
import { 
  Chart as ChartJS, ArcElement, BarElement, 
  CategoryScale, LinearScale, Tooltip, Legend 
} from 'chart.js';
import styles from './Dashboard.module.css'; // Importando o CSS Module

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function Dashboard({ transacoes }) {
  // Lógica de Agrupamento para Rosca (Apenas Saídas)
  const despesas = transacoes.filter(t => t.tipo === 'Saída');
  const agrupado = despesas.reduce((acc, item) => {
    acc[item.categoria] = (acc[item.categoria] || 0) + Number(item.valor);
    return acc;
  }, {});

  const dataRosca = {
    labels: Object.keys(agrupado),
    datasets: [{
      data: Object.values(agrupado),
      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
      borderWidth: 1
    }]
  };

  const totalEntradas = transacoes
    .filter(t => t.tipo === 'Entrada')
    .reduce((acc, t) => acc + Number(t.valor), 0);
    
  const totalSaidas = transacoes
    .filter(t => t.tipo === 'Saída')
    .reduce((acc, t) => acc + Number(t.valor), 0);

  const dataBarras = {
    labels: ['Entradas', 'Saídas'],
    datasets: [{
      label: 'Total em R$',
      data: [totalEntradas, totalSaidas],
      backgroundColor: ['#2ecc71', '#e74c3c'],
    }]
  };

  return (
    <div className={styles.container}>
      <div className={styles.chartWrapper}>
        <h3>Gastos por Categoria</h3>
        <Doughnut data={dataRosca} options={{ responsive: true }} />
      </div>

      <div className={styles.chartWrapper}>
        <h3>Entradas vs Saídas</h3>
        <Bar data={dataBarras} options={{ responsive: true }} />
      </div>
    </div>
  );
}

export default Dashboard;