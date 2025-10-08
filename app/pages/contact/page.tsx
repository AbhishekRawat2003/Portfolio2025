'use client'
import useScrollAnimation from "@/app/hooks/useScrollAnimation"; // Adjust path as necessary

export default function Contact() {
    // Initialize the custom hook
    const animateRef = useScrollAnimation('0px'); 

    return (
        <div className="contact" id="contact">

            <div className="mainscreen-1"></div>
            <div className="mainscreen-1">
                <section className="contact-section">
                    
                    {/* Contact Heading: Slide from LEFT */}
                    <div 
                        className="contact-section-1 text fade-in-scroll slide-from-left"
                        ref={animateRef}
                    >
                        Contact
                    </div>

                    {/* Main Dark Content Area */}
                    <div className="contact-section-dark">
                        <div className="contact-header">
                            {/* This area is empty in your current structure, but ready for content */}
                        </div>

                        {/* Contact Grid: Animate each box individually for a staggered look */}
                        <div className="contact-grid">
                            
                            {/* Box 1: LOCATION - Slide from LEFT */}
                            <div 
                                className="contact-box fade-in-scroll slide-from-left"
                                ref={animateRef}
                            >
                                <h3>LOCATION</h3>
                                <p>Sitapur Jawalpur,<br />77 near Jamalpur Phatak,<br />Haridwar, Uttarakhand</p>
                                <button className="btn-outline">GET DIRECTIONS</button>
                            </div>

                            {/* Box 2: CONTACT - Fade in (no slide, or slight delay on slide-from-left) */}
                            <div 
                                className="contact-box fade-in-scroll" // Simple fade-in
                                ref={animateRef}
                            >
                                <h3>CONTACT</h3>
                                <p><a href="mailto:abhirawathdr@gmail.com">abhirawathdr@gmail.com</a></p>
                                <p>091 84450 33239</p>
                                <p>091 74099 47912</p>
                            </div>

                            {/* Box 3: STALK US - Slide from RIGHT */}
                            <div 
                                className="contact-box fade-in-scroll slide-from-right"
                                ref={animateRef}
                            >
                                <h3>STALK US</h3>
                                <p><a href="www.linkedin.com/in/abhishekrawat2003">Linkedin</a></p>
                                <p><a href="https://github.com/AbhishekRawat2003">Github</a></p>
                            </div>
                        </div>
                    </div>

                    {/* Footer: Slide up/Fade in */}
                    <footer 
                        className="contact-footer fade-in-scroll" // Simple fade/slide-up from your CSS
                        ref={animateRef}
                    >
                        <p>© {new Date().getFullYear()} Abhishek Rawat | Built with ❤️ in Haridwar</p>
                        <div className="footer-links">
                            <a href="#">Privacy Policy</a>
                            <a href="#">Terms</a>
                            <a href="#">Support</a>
                        </div>
                    </footer>
                </section>
            </div>
            <div className="mainscreen-1"></div>
        </div>
    )
}