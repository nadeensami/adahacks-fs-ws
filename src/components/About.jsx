import '../styles/about.css';

export default function About() {
  return (
    <section id="about">
      <div className="about-child about-img"></div>
      <div className="about-child">
        <h2>About Me</h2>

        <p>
          I am a software engineer with <strong>2.5 years</strong> of industry experience. My
          expertise include full-stack web development, since I took the AdaHacks workshop!
        </p>

        <p>
          In my free time, I enjoy solving puzzles, reading, watching TV, and spending time with
          family and close friends. You can usually find me rock climbing!
        </p>

        <a href="Resume.pdf" className="button" target="_blank">
          Resume
        </a>
      </div>
    </section>
  );
}
