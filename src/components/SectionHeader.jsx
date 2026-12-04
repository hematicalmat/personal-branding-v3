export function SectionHeader({ label, headingLead, headingEmphasis, className = '' }) {
  return (
    <div className={`section-heading ${className}`.trim()}>
      <p className="section-label">{label}</p>
      <h2>
        {headingLead} <em>{headingEmphasis}</em>
      </h2>
    </div>
  )
}
