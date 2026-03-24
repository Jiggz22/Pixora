function ServiceCard({ title, text, color }) {
  return (
    <div className={`service-card ${color}`}>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export default ServiceCard;
