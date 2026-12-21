// Inline style: in JSX the style attribute takes an object with camelCase keys
const heroTitleStyle = {
  fontSize: '3rem',
  letterSpacing: '1px',
  textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
};

const Hero = () => {
  return (
    <section id="home" className="hero">
      <h2 style={heroTitleStyle}>Welcome!</h2>
      <p className="hero__text">We build fast, modern web experiences with React.</p>
      <a className="btn" href="#services">See what we do</a>
    </section>
  );
};

export default Hero;
