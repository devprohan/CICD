import Card from '../Components/Card';

function Home() {
  return (
    <div id="home" className="home-page">
      <section className="hero-section">
        <h1>Welcome to React</h1>
        <p>Build modern, fast, and responsive web applications.</p>
      </section>

      <section id="about" className="about-section">
        <Card />
      </section>
    </div>
  );
}

export default Home;
