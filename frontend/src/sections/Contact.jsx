import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";
import SectionHeading from "../components/SectionHeading";
import { PROFILE } from "../data/profile";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

/**
 * Contact section with client-side validation, configurable EmailJS support,
 * and an honest mailto: fallback when no email service is configured.
 */
function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const isEmailJsConfigured = Boolean(
    PROFILE.emailJs.serviceId && PROFILE.emailJs.templateId && PROFILE.emailJs.publicKey
  );

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status.type !== "idle") {
      setStatus({ type: "idle", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!isEmailJsConfigured) {
      if (!PROFILE.email) {
        setStatus({
          type: "info",
          message:
            "Direct contact delivery is not configured yet. Please check back soon once contact details are published.",
        });
        return;
      }

      const mailtoSubject = encodeURIComponent(formData.subject.trim());
      const mailtoBody = encodeURIComponent(
        `Hi ${PROFILE.name},\n\n${formData.message.trim()}\n\nFrom: ${formData.name.trim()} (${formData.email.trim()})`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setStatus({
        type: "info",
        message:
          "Your default email client has been opened with your message pre-filled.",
      });
      return;
    }

    setStatus({ type: "loading", message: "Sending your message..." });

    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: PROFILE.emailJs.serviceId,
          template_id: PROFILE.emailJs.templateId,
          user_id: PROFILE.emailJs.publicKey,
          template_params: {
            from_name: formData.name.trim(),
            from_email: formData.email.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim(),
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message via EmailJS.");
      }

      setFormData(INITIAL_FORM);
      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully.",
      });
    } catch {
      setStatus({
        type: "error",
        message: `Could not send automatically. Please email me directly at ${PROFILE.email}.`,
      });
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Work Together"
          subtitle="Open to software engineering opportunities, backend collaborations, and technical discussions."
        />

        <div className="contact__grid">
          {/* Direct Contact Info */}
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <h3 className="contact__info-title">Get in Touch</h3>
            <p className="contact__info-desc">
              Whether you&apos;re hiring for a Laravel / PHP Developer role or want to discuss a
              web application project, feel free to reach out.
            </p>

            <div className="contact__links">
              {PROFILE.email && (
                <a href={`mailto:${PROFILE.email}`} className="contact-item">
                  <span className="contact-item__icon" aria-hidden="true">
                    <Mail size={19} />
                  </span>
                  <div>
                    <span className="contact-item__label">Email</span>
                    <span className="contact-item__value">{PROFILE.email}</span>
                  </div>
                </a>
              )}

              {PROFILE.phone && (
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="contact-item"
                >
                  <span className="contact-item__icon" aria-hidden="true">
                    <Phone size={19} />
                  </span>
                  <div>
                    <span className="contact-item__label">Phone</span>
                    <span className="contact-item__value">{PROFILE.phone}</span>
                  </div>
                </a>
              )}

              {PROFILE.social.linkedin && (
                <a
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <span className="contact-item__icon" aria-hidden="true">
                    <LinkedInIcon size={19} />
                  </span>
                  <div>
                    <span className="contact-item__label">LinkedIn</span>
                    <span className="contact-item__value">linkedin.com/in/khushimaisuriya</span>
                  </div>
                </a>
              )}

              {PROFILE.social.github && (
                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <span className="contact-item__icon" aria-hidden="true">
                    <GitHubIcon size={19} />
                  </span>
                  <div>
                    <span className="contact-item__label">GitHub</span>
                    <span className="contact-item__value">View Repositories</span>
                  </div>
                </a>
              )}

              <div className="contact-item">
                <span className="contact-item__icon" aria-hidden="true">
                  <MapPin size={19} />
                </span>
                <div>
                  <span className="contact-item__label">Availability</span>
                  <span className="contact-item__value">{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Validated Contact Form */}
          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <div className="contact-form__row">
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className={`form-input ${errors.name ? "form-input--error" : ""}`}
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className={`form-input ${errors.email ? "form-input--error" : ""}`}
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject" className="form-label">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                className={`form-input ${errors.subject ? "form-input--error" : ""}`}
                placeholder="Role opportunity or project inquiry"
                value={formData.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && <span className="form-error">{errors.subject}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                className={`form-input form-textarea ${errors.message ? "form-input--error" : ""}`}
                placeholder="Tell me about the role or project..."
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            {status.type !== "idle" && (
              <div
                className={`form-status form-status--${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.type === "success" || status.type === "info" ? (
                  <CheckCircle2 size={18} aria-hidden="true" />
                ) : (
                  <AlertCircle size={18} aria-hidden="true" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary contact-form__submit"
              disabled={status.type === "loading"}
            >
              <Send size={16} aria-hidden="true" />
              <span>
                {status.type === "loading"
                  ? "Sending..."
                  : isEmailJsConfigured
                  ? "Send Message"
                  : "Compose Email"}
              </span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
