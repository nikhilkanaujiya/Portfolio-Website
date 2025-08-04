// App.js
import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>Nikhil Kanaujiya</h1>
        <p>B.Tech Student | Web Developer | Java & Python Programmer</p>
        <p>
          <a href="mailto:kanaujiyanikhil905@gmail.com">kanaujiyanikhil905@gmail.com</a> |{' '}
          <a href="tel:+916307841510">+91-6307841510</a>
        </p>
        <p>
          <a href="https://linkedin.com/in/nikhil-kanaujiya" target="_blank" rel="noopener noreferrer">LinkedIn</a> |{' '}
          <a href="https://leetcode.com/u/Nikhilkanaujiya" target="_blank" rel="noopener noreferrer">LeetCode</a>
        </p>
      </header>

      <div className="container">
        <section>
          <h2>Professional Summary</h2>
          <p>
            Passionate B.Tech student with a solid foundation in programming and web development. Eager to contribute
            to impactful software projects in a collaborative, innovation-driven environment.
          </p>
        </section>

        <section>
          <h2>Skills</h2>
          <ul>
            <li><strong>Frontend:</strong> HTML, CSS, JavaScript</li>
            <li><strong>Backend:</strong> PHP, Java</li>
            <li><strong>Database:</strong> MySQL, SQL</li>
            <li><strong>Languages:</strong> Java, Python, C</li>
            <li><strong>Soft Skills:</strong> Leadership, Teamwork, Adaptability, Communication</li>
          </ul>
        </section>

        <section>
          <h2>Projects</h2>
          <div className="project">
            <h3>PGLife Website Clone</h3>
            <p>A full-stack PG listing site with login, filtering, and storage features.<br/><strong>Tech Stack:</strong> HTML, CSS, PHP, JavaScript, MySQL</p>
          </div>
          <div className="project">
            <h3>Camera App</h3>
            <p>Browser-based app to capture snapshots using webcam feed.<br/><strong>Tech Stack:</strong> HTML5, JavaScript</p>
          </div>
          <div className="project">
            <h3>Brain Trainer Game</h3>
            <p>Java console game that challenges memory with time limits.<br/><strong>Tech Stack:</strong> Core Java</p>
          </div>
        </section>

        <section>
          <h2>Education</h2>
          <ul>
            <li><strong>B.Tech</strong> – Dr. A.P.J. Abdul Kalam Technical University (2022–2026)</li>
            <li><strong>Intermediate (UP Board)</strong> – 2022</li>
            <li><strong>High School (UP Board)</strong> – 2020</li>
          </ul>
        </section>

        <section>
          <h2>Certifications</h2>
          <ul>
            <li>3-Star in Java on HackerRank</li>
            <li>3-Star in Python on HackerRank</li>
            <li>HTML & CSS – Great Learning</li>
            <li>Web Development (Internshala) – Score: 74%</li>
          </ul>
        </section>

        <section>
          <h2>Languages</h2>
          <p>English, Hindi</p>
        </section>
      </div>

      <footer className="footer">
        <p>&copy; 2025 Nikhil Kanaujiya | Designed with React</p>
      </footer>
    </div>
  );
}

export default App;
