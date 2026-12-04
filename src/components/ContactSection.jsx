import { CONTACT_DATA } from '../data/portfolio'

export function ContactSection() {
  return (
    <section id="contact" className="contact section">
      <h2 className="shine-target">
        {CONTACT_DATA.headingLead} <em>{CONTACT_DATA.headingEmphasis}</em>
      </h2>

      <div className="social-links">
        {CONTACT_DATA.links.map((link) => (
          <a
            key={link.href}
            className="shine-target"
            href={link.href}
            {...(link.external
              ? { target: '_blank', rel: 'noreferrer' }
              : {})}
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  )
}
