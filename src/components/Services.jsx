import ServiceCard from "./ServiceCard";

function Services() {
  return (
    <section className="services">
      <h2>What I Do</h2>

      <div className="services-grid">
        <ServiceCard
          title="UI Design"
          text="Designing clean, visually engaging and accessible interfaces."
          color="violet"
        />
        <ServiceCard
          title="UX Research"
          text="Understanding user needs and pain points through research."
          color="cyan"
        />
        <ServiceCard
          title="Wireframing"
          text="Structuring layouts and flows before visual design."
          color="pink"
        />
      </div>
    </section>
  );
}

export default Services;
