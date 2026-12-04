
import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  CheckCircle,
  AlertCircle,
  Loader
} from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus('loading');
    setFeedback('');

    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/owinocliff328@gmail.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            ...formData,
            _subject: `Portfolio Message: ${formData.subject}`,
            _template: 'table'
          })
        }
      );

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(
          result.message || 'Your message could not be sent.'
        );
      }

      setStatus('success');
      setFeedback(
        'Your message has been sent successfully. Thank you for reaching out!'
      );

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      console.error('Contact form error:', error);

      setStatus('error');
      setFeedback(
        'Sorry, your message could not be sent. Please try again or email me directly at owinocliff328@gmail.com.'
      );
    }
  };

  return (
    <main className="contact-page">
      <section className="contact-section">

        <div className="section-heading">
          <span className="contact-label">LET'S CONNECT</span>

          <h1>
            Get in <span>Touch.</span>
          </h1>

          <p>
            Have a project idea, collaboration opportunity, or just
            want to say hello? I'd be happy to hear from you.
          </p>
        </div>

        <div className="contact-content">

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
                <a href="tel:0116518229">
                  0116518229
                </a>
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
              onSubmit={handleSubmit}
            >
              <label htmlFor="name">Your Name</label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label htmlFor="email">Your Email</label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label htmlFor="subject">Subject</label>

              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="What is your message about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />

              <label htmlFor="message">Your Message</label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />

              {feedback && (
                <div
                  className={`contact-feedback ${status}`}
                  role="status"
                  aria-live="polite"
                >
                  {status === 'success' ? (
                    <CheckCircle size={19} />
                  ) : (
                    <AlertCircle size={19} />
                  )}

                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                className="contact-submit-btn"
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <>
                    Sending...
                    <Loader size={18} className="sending-spinner" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>

            </form>
          </div>

        </div>
      </section>
    </main>
  );
}

export default Contact;
