// pages/About.js (or wherever your About component is located)
'use client'
import useScrollAnimation from "@/app/hooks/useScrollAnimation"; // Adjust the path as needed

export default function About() {
    // Initialize the custom hook
    const animateRef = useScrollAnimation('0px'); 
    // You can adjust '0px' to ' -100px 0px' for earlier animation trigger, for example.

    return (
        <div className="about">
            <div className="mainscreen-1"></div>
            <div className="mainscreen-1">
                <div className="about-section">
                    {/* The original side columns from the template. They are hidden via CSS on mobile. */}
                    <div className="about-section-1"></div>
                    
                    <div className="about-section-2">
                        {/* FIRST MAIN BLOCK: WHO I AM? (Text + Image) */}
                        <div className="about-section-hero">
                            {/* Text content: Animates from LEFT */}
                            <div 
                                className="fade-in-scroll slide-from-left"
                                ref={animateRef} // Attach the ref
                            >
                                <div className="about-section-heading">
                                    <p className="text">WHO I AM ?</p>
                                </div>
                                <div>
                                    My name is <span className="text">ABHISHEK RAWAT</span>. I am a professional and enthusiastic programmer in my daily life. I am a quick learner with a self-learning attitude. I love to learn and explore new technologies and am passionate about problem-solving. I love almost all the stacks of web application development and love to make the web more open to the world. My core skill is based on JavaScript and I love to do most of the things using JavaScript. I am available for any kind of job opportunity that suits my skills and interests.
                                </div>
                            </div>
                            {/* Image: Animates from RIGHT */}
                            <div 
                                className="fade-in-scroll slide-from-right"
                                ref={animateRef} // Attach the ref
                            >
                                <img src="/assets/image.jpeg" alt="Abhishek Rawat" className="image" />
                            </div>
                        </div>

                        {/* SECOND MAIN BLOCK: Education (with timeline) */}
                        <div className="about-section-hero" id="education">
                            <section className="education-hero">
                                <div 
                                    className="education fade-in-scroll slide-from-left"
                                    ref={animateRef} // Attach the ref
                                >
                                    <div className="text">Education and Experience</div>
                                </div>
                                <div className="timeline">
                                    {/* Timeline Item: Animates from RIGHT */}
                                    <div 
                                        className="timeline-item fade-in-scroll slide-from-right"
                                        ref={animateRef} // Attach the ref
                                    >
                                        <h6>2021 - 2025</h6>
                                        <h4>Bachelor Degree in Technology </h4>
                                        <h5>Computer Science and Enginering</h5>
                                        <p>Uttarakhand Technical University Dehradun, Uttarakhand</p>
                                    </div>
                                    {/* If you have more timeline items, apply 'fade-in-scroll slide-from-right' and ref to each */}
                                </div>
                            </section>
                        </div>
                    </div>
                    
                    {/* The original side columns from the template. */}
                    <div className="about-section-3"></div>
                </div>
            </div>
            <div className="mainscreen-1"></div>
        </div>
    )
}