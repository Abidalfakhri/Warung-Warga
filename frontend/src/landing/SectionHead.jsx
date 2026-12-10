export default function SectionHead({ title, lead }) {
  return (
    <div className="shead">
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </div>
  )
}
