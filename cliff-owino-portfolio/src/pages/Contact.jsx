
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle
} from 'lucide-react';

function Contact() {
  return (
    <main className="contact-page">
      <section className="contact-section">

        <div className="section-heading">
          <span className="contact-label">LET'S CONNECT</span>
          <h1>Get in <span>Touch.</span></h1>
          <p>
            Have a project idea, collaboration opportunity, or just
            want to say hello? I'd be happy to hear from you.
          </p>
        </div>

        <div className="contact-content">

          {/* CONTACT INFORMATION */}
          <div className="contact-info">
            <h3>Let's start a conversation.</h3>

            <p className="contact-intro">
              I am open to learning opportunities, creative
              collaborations, technology discussions, and
              meaningful connections.
            </p>

            <div className="contact-item">
              <Mail />
              <div>
                <h3>Email</h3>
                <a href="mailto:owinocliff328@gmail.com">
                  owinocliff328@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-item">
              <Phone />
              <div>
                <h3>Phone</h3>
                <a href="tel:0116518229">0116518229</a>
              </div>
            </div>

            <div className="contact-item">
              <MapPin />
              <div>
                <h3>Location</h3>
                <p>Kisumu, Kenya</p>
              </div>
            </div>
          </div>

          {/* EMAIL FORM */}
          <div className="contact-form-card">
            <div className="contact-form-heading">
              <MessageCircle size={32} />
              <h3>Send Me a Message</h3>
              <p>
                Fill in the form below and I'll get back to you.
              </p>
            </div>

            <form
              className="contact-form"
              action="https://formsubmit.co/owinocliff328@gmail.com"
              method="POST"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact Message"
              />

              <input
                type="hidden"
                name="_template"
                value="table"
              />

              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                required
              />

              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email address"
                required
              />

              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="What is your message about?"
                required
              />

              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                required
              ></textarea>

              <button type="submit" className="contact-submit-btn">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </section>
    </main>
  );
}

export default Contact;
