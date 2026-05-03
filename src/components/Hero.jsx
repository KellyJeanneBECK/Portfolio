import "../styles/Hero.css";
import portfolioPicture from "../assets/portfolio-picture.svg";

const Hero = () => {
  const currentYear = new Date().getFullYear();

  return (
    <section className="hero-section">
      <section className="hero-header">
        <p>Portfolio.</p>
        <p>{currentYear}</p>
      </section>
      <h1>Développeuse FullStack</h1>
      <section className="hero-content">
        <h2>Kelly BECK</h2>
        <img
          className="hero-picture"
          src={portfolioPicture}
          alt="Image de profile portfolio"
        />
      </section>
    </section>
  );
};

export default Hero;
