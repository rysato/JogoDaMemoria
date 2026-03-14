export const WinMessage = ({ moves }) => {
    return (
      <div className="win-message">
        <h2>🎉 Parabéns!</h2>
        <p>Você completou o jogo em {moves} movimentos.</p>
      </div>
    );
  };