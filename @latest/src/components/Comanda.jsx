 import styles from "./Comanda.module.css";

function Comanda({ pedidos }) {

  // Calcula o valor total usando reduce
  const valorTotal = pedidos.reduce((acc, item) => {
    return acc + (item.precoUnitario * item.quantidade);
  }, 0);

  return (
    <div className={styles.recibo}>

      {/* Cabeçalho */}
      <div className={styles.cabecalho}>
        <h2>🧾 Resumo do Pedido</h2>
        <p>Mesa 04 - Atendente:  </p>
      </div>joao
      

      {/* Lista de itens */}
      <ul className={styles.lista}>
        {pedidos.map((item) => {
          const subtotal = item.precoUnitario * item.quantidade;

          return (
            <li key={item.id} className={styles.itemLista}>
              <div className={styles.nomeQuantidade}>
                <span>{item.quantidade}x</span>
                <span>{item.nome}</span>
              </div>

              <span>R$ {subtotal.toFixed(2)}</span>
            </li>
          );
        })}
      </ul>

      {/* Linha divisória */}
      <hr className={styles.linhaDivisoria} />

      {/* Total */}
      <div className={styles.totalDiv}>
        <span>Total a Pagar:</span>
        <span className={styles.valorTotal}>
          R$ {valorTotal.toFixed(2)}
        </span>
      </div>

    </div>
  );
}

export default Comanda;