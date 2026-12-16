import { useState } from 'react';
import { ArrowUpRight, Check, CircleAlert, Copy, Download } from 'lucide-react';
import profile from '@/data/profile';
import FitText from '@/components/ui/FitText';
import SectionBar from '@/components/ui/SectionBar';

const { email, location, locationNote, socialLinks, resumeUrl, contactBlurb } = profile;

const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns a message for each field that cannot be sent as it stands.
const validate = ({ name, from, message }) => {
  const errors = {};
  if (!name) errors.name = 'Enter your name.';
  if (!from) errors.email = 'Enter your email address so a reply can reach you.';
  else if (!EMAIL_SHAPE.test(from)) errors.email = 'This address looks incomplete. Use the form name@example.com.';
  if (!message) errors.message = 'Write a message before composing the email.';
  return errors;
};

// One labelled form field with its error message, wired together for assistive technology.
const Field = ({ label, name, error, as: Tag = 'input', ...props }) => {
  const id = `contact-${name}`;
  return (
    <div>
      <label htmlFor={id} className="block text-[0.9375rem] font-[650]">
        {label}
      </label>
      <Tag
        id={id}
        name={name}
        required
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="field"
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-[0.9375rem] font-[650]">
          <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
};

const Contact = () => {
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);

  // No backend: hand the message to the visitor's mail app, pre-filled.
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const from = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const found = validate({ name, from, message });
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      setStatus('');
      form.elements[firstInvalid].focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setStatus('Your mail app should now open with the message ready to send.');
  };

  // A message disappears as soon as its field is edited again.
  const clearError = (event) => {
    const { name } = event.target;
    setErrors((current) => {
      if (!current[name]) return current;
      const rest = { ...current };
      delete rest[name];
      return rest;
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title">
      <SectionBar id="contact-title" title="Contact" />

      <div className="border-b-2 border-ink bg-mark">
        <div className="wrap pt-7 pb-6">
          <a href={`mailto:${email}`} aria-label={`Email ${email}`} className="block">
            <FitText className="t-band" initial={8.6}>
              {email}
            </FitText>
          </a>
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
            <p className="max-w-[44ch] text-[clamp(1.0625rem,1.6vw,1.375rem)] leading-snug font-[650] font-stretch-90%">
              {contactBlurb}
            </p>
            <div className="no-print flex flex-wrap gap-3 md:shrink-0 md:flex-nowrap">
              <button type="button" onClick={copyEmail} className="btn btn-line">
                {copied ? (
                  <Check aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <Copy aria-hidden="true" className="h-4 w-4" />
                )}
                {copied ? 'Address copied' : 'Copy address'}
              </button>
              <a href={resumeUrl} download className="btn btn-line">
                <Download aria-hidden="true" className="h-4 w-4" />
                Résumé (PDF)
              </a>
              <span role="status" className="sr-only">
                {copied ? 'Email address copied' : ''}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap grid gap-x-12 gap-y-12 pt-10 pb-16 lg:grid-cols-[5fr_7fr]">
        <div>
          <h3 className="t-head text-2xl">Direct</h3>
          <table className="spec mt-3">
            <tbody>
              <tr>
                <th scope="row" className="w-28">
                  Email
                </th>
                <td>
                  <a href={`mailto:${email}`} className="link break-all">
                    {email}
                  </a>
                </td>
              </tr>
              {socialLinks.map((item) => (
                <tr key={item.name}>
                  <th scope="row">{item.name}</th>
                  <td>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link inline-flex items-center gap-0.5"
                    >
                      {item.handle}
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </td>
                </tr>
              ))}
              <tr>
                <th scope="row">Location</th>
                <td>
                  {location}. {locationNote}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* noValidate: the messages below replace the browser's own validation bubbles. */}
        <form onSubmit={handleSubmit} onInput={clearError} noValidate className="no-print">
          <h3 className="t-head text-2xl">Send an enquiry</h3>
          <p className="mt-2 max-w-[60ch] text-dim">
            This form opens your mail app with the message filled in. Nothing is stored on this site.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field label="Name" name="name" type="text" autoComplete="name" error={errors.name} />
            <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
          </div>
          <div className="mt-5">
            <Field
              label="Message"
              name="message"
              as="textarea"
              rows="5"
              placeholder="The role or project, timelines, and anything you would like to know."
              error={errors.message}
              className="field resize-y"
            />
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button type="submit" className="btn btn-solid">
              Compose email
            </button>
            <p role="status" className="text-[0.9375rem] font-[650]">
              {status}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
