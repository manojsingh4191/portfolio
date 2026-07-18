import React from "react";

function body() {
    return (
        <div className="body-container">
            <div className="hero_boss glass">
                <div className="adam">

                    <section className="hero">
                        <h1>Full Stack Developer</h1>
                        <p>
                            Building responsive, scalable web applications with modern
                            technologies
                        </p>
                    </section>

                    <section className="about">
                        <h2>About Me</h2>
                        <p>
                            I'm a passionate full stack developer with expertise in frontend and
                            backend development. I create seamless user experiences and robust
                            server architectures.
                        </p>
                    </section>

                    <button className="glass_button">Resume</button>
                </div>
                <div className="image">
                    <img src="src\assets\IMG_20251010_203207912_HDR.png" alt="manoj" />
                </div>
            </div>

            <section className="skills glass">
                <h2>Skills</h2>
                <div className="skills-grid">
                    <div className="box box-1">

                        <div className="skill-card card-1">
                            <h3>Frontend</h3>
                            <div className="icon">
                                <img src="src\assets\html.png" alt="html" className="html_icon" />
                                <img src="src\assets\css.png" alt="CSS" className="css_icon" />
                                <img src="src\assets\js_5968292.png" alt="JS" className="JS_icon" />
                                <img src="src\assets\structure_3334886.png" alt="react" className="react_icon" />
                                <img src="src\assets\pngwing.com.png" alt="tailwind" className="tailwind_icon" />
                            </div>
                        </div>
                    </div>
                    <div className="box box-2">

                        <div className="skill-card card-2">
                            <h3>Backend</h3>
                            <p>Node.js, Express, Python, SQL, MongoDB</p>
                        </div>
                    </div>
                    <div className="box box-3">

                        <div className="skill-card card-3">
                            <h3>Tools</h3>
                            <p>Git, Docker, REST APIs, Webpack</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="projects">
                <h2>Projects</h2>
                <div className="projects-grid">
                    <div className="project-card">
                        <h3>Project 1</h3>
                        <p>Description of your project</p>
                    </div>
                    <div className="project-card">
                        <h3>Project 2</h3>
                        <p>Description of your project</p>
                    </div>
                </div>
            </section>

            <section className="contact">
                <h2>Get In Touch</h2>
                <p>Email: your.email@example.com</p>
            </section>
        </div>
    );
}

export default body;
