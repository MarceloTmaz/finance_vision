import React, { useState, useEffect } from 'react';
import Dashboard from './Dashboard';
import TransactionCard from './TransactionCard';
import styles from './App.module.css'; // Importando o módulo

function App() {
  const [transacoes, setTransacoes] = useState(() => {
    const salvo = localStorage.getItem('finance_data');
    return salvo ? JSON.parse(salvo) : [];
  });

  const [filtro, setFiltro] = useState('Todos');
  const [form, setForm] = useState({ descricao: '', valor: '', tipo: 'Saída', categoria: '' });

  useEffect(() => {
    localStorage.setItem('finance_data', JSON.stringify(transacoes));
  }, [transacoes]);

  const adicionarTransacao = (e) => {
    e.preventDefault();
    if (!form.categoria || Number(form.valor) <= 0) return alert("Valores devem ser positivos!");

    const nova = { ...form, id: Date.now(), valor: Number(form.valor) };
    setTransacoes([...transacoes, nova]);
    setForm({ descricao: '', valor: '', tipo: 'Saída', categoria: '' });
  };

  const totalEntradas = transacoes.filter(t => t.tipo === 'Entrada').reduce((acc, t) => acc + t.valor, 0);
  const totalSaidas = transacoes.filter(t => t.tipo === 'Saída').reduce((acc, t) => acc + t.valor, 0);
  const saldo = totalEntradas - totalSaidas;

  const transacoesFiltradas = transacoes.filter(t => filtro === 'Todos' || t.tipo === filtro);

  return (
    <div className={styles.mainContainer}>
      <h1 className={styles.title}>Finance Vision</h1>
      
      <div className={styles.summaryContainer}>
        <div className={styles.summaryCard}>
          <h3>Saldo Atual</h3>
          <h2 className={saldo >= 0 ? styles.saldoPositivo : styles.saldoNegativo}>
            R$ {saldo.toFixed(2)}
          </h2>
        </div>
        <div className={styles.summaryCard}>
          <small>Entradas</small>
          <p className={styles.saldoPositivo}>R$ {totalEntradas.toFixed(2)}</p>
        </div>
        <div className={styles.summaryCard}>
          <small>Saídas</small>
          <p className={styles.saldoNegativo}>R$ {totalSaidas.toFixed(2)}</p>
        </div>
      </div>

      <form onSubmit={adicionarTransacao} className={styles.form}>
        <input placeholder="Descrição" value={form.descricao} onChange={e => setForm({...form, descricao: e.target.value})} required />
        <input type="number" placeholder="Valor" value={form.valor} onChange={e => setForm({...form, valor: e.target.value})} required />
        <select value={form.tipo} onChange={e => setForm({...form, tipo: e.target.value})}>
          <option value="Entrada">Entrada</option>
          <option value="Saída">Saída</option>
        </select>
        <input placeholder="Categoria" value={form.categoria} onChange={e => setForm({...form, categoria: e.target.value})} required />
        <button type="submit" className={styles.btnPrimary}>Adicionar</button>
      </form>

      <Dashboard transacoes={transacoes} />

      <div className={styles.historySection}>
        <h3>Histórico de Transações</h3>
        <div className={styles.filterGroup}>
          {['Todos', 'Entrada', 'Saída'].map(f => (
            <button 
              key={f}
              onClick={() => setFiltro(f)}
              className={`${styles.filterBtn} ${filtro === f ? styles.filterBtnActive : ''}`}
            >
              {f}
            </button>
          ))}
        </div>

        {transacoesFiltradas.map(t => (
          <TransactionCard key={t.id} {...t} />
        ))}
      </div>
    </div>
  );
}

export default App;