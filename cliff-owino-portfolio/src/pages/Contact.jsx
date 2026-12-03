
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
          <span>LET'S CONNECT</span>
          <h1>Get in Touch.</h1>
          <p>
            Have a project idea, collaboration opportunity, or just want
            to say hello? I'd be happy to hear from you.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Let's start a conversation.</h2>

            <p>
              I am open to learning opportunities, creative collaborations,
              technology discussions, and meaningful connections.
            </p>

            <div className="contact-item">
              <Mail size={22} />
              <div>
                <span>Email</span>
                <a href="mailto:owinocliff328@gmail.com">
                  owinocliff328@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-item">
              <Phone size={22} />
              <div>
                <span>Phone</span>
                <a href="tel:0116518229">0116518229</a>
              </div>
            </div>

            <div className="contact-item">
              <MapPin size={22} />
              <div>
                <span>Location</span>
                <p>Kisumu, Kenya</p>
              </div>
            </div>
          </div>

          <div className="contact-message-card">
            <MessageCircle size={34} />

            <h2>Have something in mind?</h2>

            <p>
              Send me an email and let's discuss your idea,
              project, or opportunity.
            </p>

            <a
              href="mailto:owinocliff328@gmail.com?subject=Hello%20Cliff"
              className="btn-primary"
            >
              Send Me an Email <Send size={18} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
