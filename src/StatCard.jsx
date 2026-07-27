function StatCard({ title, value, unit, buttonText, onClick }) {

    return (
        <div className={`card ${title.toLowerCase()}`}>
        <h2 style={{ color: "black" }}>{title}</h2>
        <h3 style={{ color: "black" }}>{value} {unit}</h3>
        <button onClick={onClick}>{buttonText}</button>
      </div>
    );
  }
  
  export default StatCard;