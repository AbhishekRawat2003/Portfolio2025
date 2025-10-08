'use client'
import useScrollAnimation from "./hooks/useScrollAnimation";
import Link from 'next/link'; // 1. Import the Link component

export default function Home() {
  const animateRef = useScrollAnimation('0px');

  return (
    <div className="home">

      <div className="mainscreen-1"></div>
      <div className="mainscreen-1">
        <nav className="navscreen">
          <div className="navscreen-1 text">A.Rawat</div>
          <div className="navscreen-1">
            <ul>
              {/* 2. Refactor to use Next.js <Link> for internal navigation */}
              <li><Link href="#about" legacyBehavior passHref><a href="#about">About</a></Link></li>
              <li><Link href="#skills" legacyBehavior passHref><a href="#skills">Skills</a></Link></li>
              <li><Link href="#education" legacyBehavior passHref><a href="#education">Education</a></Link></li>
              {/* Assuming you might add a blog section later */}
              <li><Link href="/blog" legacyBehavior passHref><a href="/blog">Blog</a></Link></li>
              <li><Link href="#contact" legacyBehavior passHref><a href="#contact">Contact</a></Link></li>
            </ul>
          </div>
        </nav>

        <div className="hero-section" id="about">
          {/* Left Hero Text Block (Slide from Left) */}
          <div
            className="hero-section-1 fade-in-scroll slide-from-left"
            ref={animateRef}
          >
            <div className="hero-section-content">
              Hello,<br />
              This is <span className="text text-1 text-2">Abhishek Rawat</span>, a Passionate and Professional{" "}
              <span className="text text-1 text-2">Software Developer</span>.
            </div>

          </div>

          {/* Right VS Code Box (Slide from Right) */}
          <div
            className="hero-section-1 fade-in-scroll slide-from-right"
            ref={animateRef}
          >
            <div className="vscode-box">
              <div className="vscode-titlebar">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
                <span className="title">portfolio.js</span>
              </div>
              <div className="vscode-content">
                <pre className="code-block">
                  <code>
                    <span className="keyword">const</span> coder = {"{"}<br />
                    &nbsp;&nbsp;<span className="key">name</span>: <span className="string">'Abhishek Rawat'</span>,<br />
                    &nbsp;&nbsp;<span className="key">skills</span>:[
                    <span className="string">'Python'</span>,
                    <span className="string">'JavaScript'</span>,
                    <span className="string">'HTML'</span>,
                    <span className="string">'CSS'</span>,
                    <span className="string">'Docker'</span>,
                    <span className="string">'Next.js'</span>,
                    <br />
                    <span className="string">'MySQL'</span>
                    ],<br />
                    &nbsp;&nbsp;
                    <span className="key">hardWorker</span>:
                    <span className="boolean">true</span>,<br />
                    &nbsp;&nbsp;<span className="key">quickLearner</span>:
                    <span className="boolean">true</span>,<br />
                    &nbsp;&nbsp;<span className="key">problemSolver</span>:
                    <span className="boolean">true</span>,<br />
                    &nbsp;&nbsp;hireable:
                    <span className="func">function</span> () {"{"}<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">return</span> (<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;this.hardWorker &&<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;this.problemSolver &&<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;this.skills.length {">"}= 5<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;);<br />
                    &nbsp;&nbsp;{"}"}<br />
                    {"};"}
                  </code>
                </pre>
              </div>

            </div>
          </div>
        </div>
      </div>
      <div className="mainscreen-1"></div>
    </div>
  );
}