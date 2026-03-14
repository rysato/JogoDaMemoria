export const GameHeader = ({ score, moves, onReset }) => {
    return (
      <div className="game-header">
        <h1>🎮 Jogo da Memória</h1>
        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">Acertos: </span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Movimentos: </span>
            <span className="stat-value">{moves}</span>
          </div>
        </div>
        <button className="reset-button" onClick={onReset}>Novo Jogo</button>
      </div>
    );
  };    