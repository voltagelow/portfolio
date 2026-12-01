import React, { useState } from "react";
import * as emailjs from "emailjs-com";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { meta } from "../../content_option";
import { Container, Row, Col, Alert } from "react-bootstrap";
import { contactConfig, socialprofils } from "../../content_option";

const emailServiceSettings = {
  serviceId: process.env.REACT_APP_EMAILJS_SERVICE_ID || contactConfig.YOUR_SERVICE_ID,
  templateId: process.env.REACT_APP_EMAILJS_TEMPLATE_ID || contactConfig.YOUR_TEMPLATE_ID,
  publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY || contactConfig.YOUR_USER_ID,
};
const isEmailServiceConfigured = Object.values(emailServiceSettings).every(
  (value) => value && !/^(service_id|template_id|user_id)$/i.test(value)
);

export const ContactUs = () => {
  const [formData, setFormdata] = useState({
    email: "",
    name: "",
    message: "",
    loading: false,
    show: false,
    alertmessage: "",
    variant: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.loading) return;
    if (!isEmailServiceConfigured) {
      setFormdata((current) => ({
        ...current,
        alertmessage: "The contact form is not configured yet. Please email me directly using the address shown here.",
        variant: "warning",
        show: true,
      }));
      return;
    }
    setFormdata((current) => ({ ...current, loading: true, show: false }));

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      reply_to: formData.email,
      user_name: formData.name,
      to_name: contactConfig.YOUR_EMAIL,
      message: formData.message,
    };

    try {
      await emailjs.send(
        emailServiceSettings.serviceId,
        emailServiceSettings.templateId,
        templateParams,
        emailServiceSettings.publicKey
      );
      setFormdata((current) => ({
        ...current,
        name: "",
        email: "",
        message: "",
        loading: false,
        alertmessage: "Thanks for your message. I’ll be in touch soon.",
        variant: "success",
        show: true,
      }));
    } catch {
      setFormdata((current) => ({
        ...current,
        loading: false,
        alertmessage: "Your message could not be sent. Please try again or email me directly.",
        variant: "danger",
        show: true,
      }));
    }
  };

  const handleChange = (e) => {
    setFormdata((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <HelmetProvider>
      <Container>
        <Helmet>
          <meta charSet="utf-8" />
          <title>{meta.title} | Contact</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4">Contact Me</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <Row className="sec_sp">
          <Col lg="12">
            <Alert
              show={formData.show}
              variant={formData.variant}
              className={`rounded-0 co_alert ${
                formData.show ? "d-block" : "d-none"
              }`}
              onClose={() => setFormdata((current) => ({ ...current, show: false }))}
              dismissible
            >
              <p className="my-0">{formData.alertmessage}</p>
            </Alert>
          </Col>
          <Col lg="5" className="mb-5">
            <h3 className="color_sec py-4">Get in touch</h3>
            <address>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${contactConfig.YOUR_EMAIL}`}>
                {contactConfig.YOUR_EMAIL}
              </a>
              <br />
              <br />
              {contactConfig.hasOwnProperty("YOUR_FONE") ? (
                <p>
                  <strong>Phone:</strong> {contactConfig.YOUR_FONE}
                </p>
              ) : (
                ""
              )}
              <p><strong>Location:</strong> {contactConfig.YOUR_ADDRESS}</p>
            </address>
            <p>{contactConfig.description}</p>
            <nav className="contact-profiles" aria-label="Professional profiles">
              {socialprofils.github && <a href={socialprofils.github} target="_blank" rel="noreferrer">GitHub</a>}
              {socialprofils.linkedin && <a href={socialprofils.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            </nav>
          </Col>
          <Col lg="7" className="d-flex align-items-center">
            <form onSubmit={handleSubmit} className="contact__form w-100">
              <Row>
                <Col lg="6" className="form-group">
                  <input
                    className="form-control"
                    id="name"
                    name="name"
                    placeholder="Name"
                    value={formData.name || ""}
                    type="text"
                    required
                    onChange={handleChange}
                    autoComplete="name"
                    aria-label="Your name"
                  />
                </Col>
                <Col lg="6" className="form-group">
                  <input
                    className="form-control rounded-0"
                    id="email"
                    name="email"
                    placeholder="Email"
                    type="email"
                    autoComplete="email"
                    aria-label="Your email address"
                    value={formData.email || ""}
                    required
                    onChange={handleChange}
                  />
                </Col>
              </Row>
              <textarea
                className="form-control rounded-0"
                id="message"
                name="message"
                placeholder="Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                aria-label="Your message"
              ></textarea>
              <br />
              <Row>
                <Col lg="12" className="form-group">
                  <button className="btn ac_btn" type="submit" disabled={formData.loading}>
                    {formData.loading ? "Sending…" : "Send message"}
                  </button>
                </Col>
              </Row>
            </form>
          </Col>
        </Row>
      </Container>
      <div className={formData.loading ? "loading-bar" : "d-none"}></div>
    </HelmetProvider>
  );
};
