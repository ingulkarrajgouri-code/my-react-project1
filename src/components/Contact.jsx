import React, { useState } from 'react';
import { MapPin, Clock, Phone, Mail, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    reason: 'A table for a few',
    message: ''
  });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section className="contact-hero">
        <span className="eyebrow">
          <span /> WE’D LOVE TO HEAR FROM YOU
        </span>
        <h1>
          Say hello.<br />
          <em>Stay a while.</em>
        </h1>
      </section>

      <section className="contact-main section-pad">
        <div className="contact-info">
          <span className="eyebrow">
            <span /> THE DETAILS
          </span>
          <h2>
            Find your way<br />
            to <em>Bloom.</em>
          </h2>

          <div className="detail-row">
            <span><MapPin /></span>
            <div>
              <p>
                24 Garden Lane, Koregaon Park<br />
                Pune, Maharashtra, India
              </p>
            </div>
          </div>

          <div className="detail-row">
            <span><Clock /></span>
            <div>
              <p>
                Every day, 8:00 AM – 8:00 PM<br />
                Early birds and late lunchers welcome.
              </p>
            </div>
          </div>

          <div className="detail-row">
            <span><Phone /></span>
            <div>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="detail-row">
            <span><Mail /></span>
            <div>
              <p>bloomcafe@gmail.com</p>
            </div>
          </div>
        </div>
        <div className="contact-form-wrap">
          <div className="form-heading">
            <h2>Let’s talk <em>coffee.</em></h2>
            <p>Fill in the little form and we’ll get back to you soon.</p>
          </div>
          
       {sent ? (
       <div className="success-message">
       <CheckCircle2 size={42} />
       <h3>Thanks, {form.name}!</h3>
       <p>Thanks for Booking a table with us. We’ll be in touch soon to confirm your reservation.</p>

       <div className="booking-details">
       <h3>Your Booking Details</h3>

      <p><strong>Name:</strong> {form.name}</p>
      <p><strong>Email:</strong> {form.email}</p>
      <p><strong>Reason:</strong> {form.reason}</p>
      <p><strong>Message:</strong> {form.message}</p>
    </div>

    <button className="btn btn-dark" onClick={() => setSent(false)}>
             Send another message</button>
          </div>
          ) : (
            <form onSubmit={submit} className="contact-form">
              <label>
                Your name
                <input
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="What should we call you?"
                  required
                />
              </label>

              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={update}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label>
                What’s on your mind?
                <select name="reason" value={form.reason} onChange={update}>
                  <option>A table for a few</option>
                  <option>Private event or celebration</option>
                  <option>Menu and catering enquiry</option>
                  <option>Just saying hello</option>
                </select>
              </label>

              <label>
                Your message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={update}
                  placeholder="Tell us a little more..."
                  rows="4"
                  required
                />
              </label>

              <button className="btn btn-dark" type="submit">
                Send your note <ArrowUpRight size={17} />
              </button>

              <small>We’ll only use your details to reply to your message.</small>
            </form>
          )}
        </div>
      </section>
    </>
  );
}