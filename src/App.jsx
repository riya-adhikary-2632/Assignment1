import './App.css';

// Component 1: Navigation Bar
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">MyPortfolio</div>
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

// Component 2: Header
function Header() {
  return (
    <header className="hero-header">
      <h1>Riya Adhikary</h1>
      <p>BCA Student | Frontend & Web Developer</p>
      <a href="#contact" className="btn">Get in Touch</a>
    </header>
  );
}

// Component 3: About Me
function About() {
  return (
    <section id="about" className="section">
      <h2>About Me</h2>
      <p>
        I am a Bachelor of Computer Applications (BCA) student passionate about
        building clean, responsive, and user-friendly web applications using
        HTML, CSS, JavaScript, and React.
      </p>
    </section>
  );
}

// Component 4: Education
function Education() {
  return (
    <section id="education" className="section">
      <h2>Education</h2>
      <div className="edu-card">
        <h3>Bachelor of Computer Applications (BCA)</h3>
        <p>Techno India University | 2023 – 2026</p>
      </div>
      <div className="edu-card">
        <h3>Higher Secondary (10+2)</h3>
        <p>Science / Computer Applications</p>
      </div>
    </section>
  );
}

// Component 5: Skills
function Skills() {
  const skillList = ['HTML5', 'CSS3', 'JavaScript', 'React (JSX)', 'SQL', 'Python'];

  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skillList.map((skill, index) => (
          <div key={index} className="skill-badge">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

// Component 6: Contact Information
function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact Information</h2>
      <p><strong>Email:</strong> riya@example.com</p>
      <p><strong>Phone:</strong> +91 98765 43210</p>
      <p><strong>Location:</strong> Kolkata, West Bengal, India</p>
    </section>
  );
}

// Component 7: Footer
function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Riya Adhikary. All rights reserved.</p>
    </footer>
  );
}

// Main App Component
function App() {
  return (
    <div className="portfolio-container">
      <Navbar />
      <Header />
      <main>
        <About />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;