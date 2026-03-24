import "./Contact.css";

function Contact() {
  return (
    <main className="contact-page">
      <div className="container">

        {/* HEADER */}
        <header className="contact-header">
          <h1>Contact Me</h1>
          <p>
            Have a project, internship opportunity, or collaboration in mind?
            Fill out the form below and I’ll get back to you.
          </p>
        </header>

        {/* FORM */}
        <section className="contact-form">
          <form
            action="https://formsubmit.co/your-email@gmail.com"
            method="POST"
            className="form-card"
          >
            <input type="hidden" name="_captcha" value="false" />

            <div className="form-group">
              <label>Name</label>
              <input type="text" name="name" placeholder="Your name" required />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" placeholder="your@email.com" required />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                rows="5"
                placeholder="Tell me about your project..."
                required
              ></textarea>
            </div>

            <button type="submit" className="btn primary">
              Send Message
            </button>
          </form>
        </section>

      </div>
    </main>
  );
}

export default Contact;
