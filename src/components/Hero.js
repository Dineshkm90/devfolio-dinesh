function Hero() {
  return (
    <>
    {/* HOME */}
<section id="Home" className="pt-5 pb-4">
  <div className="container">
    <div className="row align-items-center">

      {/* PROFILE PHOTO */}
      <div className="col-md-4 text-center mb-3 mb-md-0">
        <img
          src="/profile.jpeg"
          alt="K M Dinesh"
          className="img-fluid rounded-circle profile-img shadow"
        />

        {/* RESUME BUTTON */}
        <div className="resume_button mt-3">
          <a
            href="/resume.pdf"
            download
            className="btn btn-primary"
          >
            Download Resume
          </a>
        </div>
      </div>

      {/* TEXT */}
      <div className="col-md-8 text-center text-md-start">
       <h1 className="Home_heading">
  I'm <span className="name_high_light animated-name">K M Dinesh</span><br />
  Python Full Stack Developer
</h1>

      </div>

    </div>
  </div>
</section>

      <div className="background-all">

        {/* ABOUT */}
        <section id="About" className="py-5 section-card">
          <div className="container">
            <div className="row">
              <div className="col-md-3">
                <h3 className="side-heading">About Me</h3>
              </div>
              <div className="col-md-9">
                <p>
                  Motivated and detail-oriented fresher with a strong foundation in HTML, CSS,
                  Bootstrap, Python, and database management. Skilled in building responsive
                  web pages, clean code, and basic backend logic. Eager to learn and contribute
                  to professional growth.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="Education" className="py-5">
          <div className="container">
            <h3 className="mb-3">Education</h3>
            <ul className="list-unstyled">
              <li>🎓 MCA – Presidency University (2024–2026) | Pursuing</li>
              <li>🎓 BSC – Emerald’s Degree College (2021–2024) | CGPA: 8.4</li>
              <li>🏫 MPC – Sri Chaitanya Junior College | CGPA: 6.55</li>
              <li>🏫 SSC – Sri Sai Ram Vidyalaya | CGPA: 8.2</li>
            </ul>
          </div>
        </section>

       {/* SKILLS */}
<section id="Skills" className="py-5">
  <div className="container">
    <div className="row">

      {/* SIDE HEADING */}
      <div className="col-md-3">
        <h3 className="side-heading">Technical Skills</h3>
      </div>

      {/* CONTENT */}
      <div className="col-md-9">
        <div className="skill_div">
          <ul className="mb-0">
            <li>Front-End: HTML, CSS3, Bootstrap</li>
            <li>Programming: Python</li>
            <li>Backend: RESTful APIs, Server-side scripting.</li>
            <li>Database: MySQL, MongoDB</li>
            <li>Tools: VS Code, GitHub</li>
          </ul>
        </div>
      </div>

    </div>
  </div>
</section>

            {/* PROJECTS */}
<section id="Projects" className="py-5">
  <div className="container">
    <div className="row">

      <div className="col-md-3">
        <h3 className="side-heading">Projects</h3>
      </div>

      <div className="col-md-9">
        <div className="row g-4">

          <div className="col-md-6">
            <div className="project_1 p-3 h-100">
              <p className="project_description">
                <strong>Overloaded Vehicle Detection</strong><br />
                Real-time vehicle overload monitoring using Python, OpenCV, YOLOv8.
              </p>
              <div className="text-center">
                <a href="https://github.com/Dineshkm90/overloaded-vehicle-detection" className="btn btn-outline-primary btn-sm">
                  View GitHub Link
                </a>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="project_1 p-3 h-100">
              <p className="project_description">
                <strong>Food Ordering Website</strong><br />
                Responsive food ordering UI built using HTML, CSS, Bootstrap.
              </p>
              <div className="text-center">
                <a href="https://dineshkm02.ccbp.tech/" className="btn btn-outline-primary btn-sm">
                  View GitHub Link
                </a>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="project_1 p-3 h-100">
              <p className="project_description">
                <strong>Smart Inventory Management System</strong><br />
              Built a full-stack inventory management application using MongoDB, Express, React, and Node.js.

Implemented product management, stock tracking, and RESTful API integration.

Designed a responsive UI with React and Bootstrap for efficient inventory monitoring.
              </p>
              <div className="text-center">
                <a href="https://github.com/Dineshkm90/AI-Powered-Smart-Inventory-and-Sales-Management-System" className="btn btn-outline-primary btn-sm">
                  View GitHub Link
                </a>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="project_1 p-3 h-100">
              <p className="project_description">
                <strong>Face Recognition System</strong><br />
                Developed a Face Recognition System using PCA for feature extraction and ANN for face classification.

Implemented the solution using Python and OpenCV to achieve accurate face recognition.
              </p>
              <div className="text-center">
                <a href="https://github.com/Dineshkm90/PCA-ANN-Based-Face-Recognition-System" className="btn btn-outline-primary btn-sm">
                  View GitHub Link
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>
{/* CERTIFICATES */}
<section id="Certificates" className="py-5">
  <div className="container">
    <div className="row">

      <div className="col-md-3">
        <h3 className="side-heading">Certificates</h3>
      </div>

      <div className="col-md-9">
        <div className="row g-4">

          <div className="col-lg-4 col-sm-12 col-md-6">
            <div className="project_2 p-3 h-100">
              <p className="project_description">
                <strong>Static Website</strong><br />
                HTML & CSS – NXT Wave
              </p>
              <div className="text-center">
                <a href="/certificates/certificate_1.pdf" className="btn btn-outline-primary btn-sm">
                  View Certificate
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-sm-12 col-md-6">
            <div className="project_2 p-3 h-100">
              <p className="project_description">
                <strong>Responsive Website</strong><br />
                Bootstrap & Flexbox – NXT Wave
              </p>
              <div className="text-center">
                <a href="/certificates/certificate_2.pdf" className="btn btn-outline-primary btn-sm">
                  View Certificate
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-sm-12 col-md-6">
            <div className="project_2 p-3 h-100">
              <p className="project_description">
                <strong>AWS Artificial Intelligence Practitioner </strong><br />
                Learning Plan
Amazon Web Services | Completed Nov 2025
              </p>
              <div className="text-center">
                <a href="/certificates/certificate_4.pdf" className="btn btn-outline-primary btn-sm">
                  View Certificate
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-sm-12 col-md-6">
            <div className="project_2 p-3 h-100">
              <p className="project_description">
                <strong>Introduction to Databases</strong><br />
                SQL – NXT Wave
              </p>
              <div className="text-center">
                <a href="/certificates/certificate_3.pdf" className="btn btn-outline-primary btn-sm">
                  View Certificate
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-sm-12 col-md-6">
            <div className="project_2 p-3 h-100">
              <p className="project_description">
                <strong>AWS Cloud Practitioner Essentials</strong><br />
                Amazon Web Services | Completed Oct 2025
              </p>
              <div className="text-center">
                <a href="/certificates/certificate_5.pdf" className="btn btn-outline-primary btn-sm">
                  View Certificate
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-sm-12 col-md-6">
            <div className="project_2  p-3 h-100">
              <p className="project_description">
                <strong>Artificial Intelligence Internship Certificate</strong><br />
                iStudio | Aug–Sep 2025 
              </p>
              <div className="text-center">
                <a href="/certificates/certificate_6.pdf" className="btn btn-outline-primary btn-sm">
                  View Certificate
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>

 

        {/* CONTACT */}
        <section id="Contact" className="py-5 bg-light">
          <div className="container">
            <div className="contact-card">
              <h3 className="text-center mb-4">Contact Me</h3>

              <form>
                <input className="form-control mb-3" placeholder="Your Name" />
                <input className="form-control mb-3" placeholder="Email" />
                <input className="form-control mb-3" placeholder="Phone Number" />
                <button className="btn btn-primary w-100">Submit</button>
              </form>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="container text-center">

            {/* ICONS */}
            <div className="mb-3">
              <a href="https://www.linkedin.com/in/k-m-dinesh-49b514241" target="_blank" rel="noreferrer">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://github.com/Dineshkm90" target="_blank" rel="noreferrer">
                <i className="fab fa-github"></i>
              </a>
              <a href="mailto:dineshkm810@gmail.com">
                <i className="fas fa-envelope"></i>
              </a>
              <a href="tel:+917708712548">
                <i className="fas fa-phone"></i>
              </a>
            </div>

            <small>© 2026 K M Dinesh. All Rights Reserved.</small>
          </div>
        </footer>

      </div>
    </>
  );
}

export default Hero;
