import "../styles/Hero.css";
import portfolioPicture from "../assets/portfolio-picture.svg";

const Hero = () => {
  const currentYear = new Date().getFullYear();

  const title = "Développeuse FullStack • ";
  const repeatTitle = new Array(12).fill(title).join("");

  return (
    <section className="hero-section">
      <section className="hero-header">
        <p>Portfolio.</p>
        <p>{currentYear}</p>
      </section>
      <h1>Développeuse FullStack</h1>
      <section className="hero-banner">
        <p>{repeatTitle}</p>
      </section>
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
