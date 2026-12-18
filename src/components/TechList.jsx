export default function TechList({ items }) {
  return (
    <ul className="tech-list flex flex-wrap gap-2" aria-label="Technologies">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  )
}
