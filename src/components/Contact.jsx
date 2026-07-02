import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Contact</span>
          <h2>Let's Connect</h2>
          <p>Feel free to contact me for freelance work or job opportunities.</p>
        </div>

        <div className="contact-content">
          <div>
            <div className="contact-box">
              <FaEnvelope />
              <div>
                <h4>Email</h4>
                <p>your@email.com</p>
              </div>
            </div>

            <div className="contact-box">
              <FaPhoneAlt />
              <div>
                <h4>Phone</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-box">
              <FaMapMarkerAlt />
              <div>
                <h4>Location</h4>
                <p>Ahmedabad, Gujarat</p>
              </div>
            </div>

            <div className="social-icons">
              <a href="https://github.com/dheuvin" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/dhruvin-bhagat-372824284/" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="mailto:dhruvinbhagat08mail.com" aria-label="Email">
                <FaEnvelope />
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <input type="text" placeholder="Your Name" aria-label="Your Name" />
            <input type="email" placeholder="Your Email" aria-label="Your Email" />
            <textarea rows="6" placeholder="Your Message" aria-label="Your Message"></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
