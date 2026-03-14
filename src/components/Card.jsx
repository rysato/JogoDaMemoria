export const Card = ({ card, onClick }) => {
    let cardClass = "card";
    if (card.isFlipped) cardClass += " flipped";
    if (card.isMatched) cardClass += " matched";
  
    return (
      <div className={cardClass} onClick={() => onClick(card)}>
        <div className="card-inner">
          <div className="card-front">?</div>
          <div className="card-back">{card.value}</div>
        </div>
      </div>
    );
  };    