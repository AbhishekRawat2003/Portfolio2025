'use client'

import useScrollAnimation from "./hooks/useScrollAnimation";
import Link from 'next/link';

export default function Home() {
  // Separate refs for multiple animated elements
  const leftRef = useScrollAnimation('0px');
  const rightRef = useScrollAnimation('0px');

  return (
    <div className="home">

      {/* Empty top screen */}
      <div className="mainscreen-1"></div>

      <div className="mainscreen-1">
        {/* Navigation */}
        <nav className="navscreen">
          <div className="navscreen-1 text">A.Rawat</div>
          <div className="navscreen-1">
            <ul>
              <li><Link href="#about">About</Link></li>
              <li><Link href="#skills">Skills</Link></li>
              <li><Link href="#education">Education</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="#contact">Contact</Link></li>
            </ul>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="hero-section" id="about">

          {/* Left Hero Text Block */}
          <div
            className="hero-section-1 fade-in-scroll slide-from-left"
            ref={leftRef}
          >
            <div className="hero-section-content">
              Hello,<br />
              This is <span className="text text-1 text-2">Abhishek Rawat</span>, a Passionate and Professional{" "}
              <span className="text text-1 text-2">Software Developer</span>.
            </div>
          </div>

          {/* Right VS Code Box */}
          <div
            className="hero-section-1 fade-in-scroll slide-from-right"
            ref={rightRef}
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
                    &nbsp;&nbsp;<span className="key">name</span>: <span className="string">&apos;Abhishek Rawat&apos;</span>,<br />
                    &nbsp;&nbsp;<span className="key">skills</span>: [
                    <span className="string">&apos;Python&apos;</span>,
                    <span className="string">&apos;JavaScript&apos;</span>,
                    <span className="string">&apos;HTML&apos;</span>,
                    <span className="string">&apos;CSS&apos;</span>,
                    <span className="string">&apos;Docker&apos;</span>,
                    <span className="string">&apos;Next.js&apos;</span>,
                    <br />
                    <span className="string">&apos;MySQL&apos;</span>
                    ],<br />
                    &nbsp;&nbsp;<span className="key">hardWorker</span>: <span className="boolean">true</span>,<br />
                    &nbsp;&nbsp;<span className="key">quickLearner</span>: <span className="boolean">true</span>,<br />
                    &nbsp;&nbsp;<span className="key">problemSolver</span>: <span className="boolean">true</span>,<br />
                    &nbsp;&nbsp;<span className="key">hireable</span>: <span className="func">function</span> () {"{"}<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">return</span> (<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;this.hardWorker &&<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;this.problemSolver &&<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;this.skills.length {">="} 5<br />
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

      {/* Empty bottom screen */}
      <div className="mainscreen-1"></div>
    </div>
  );
}
