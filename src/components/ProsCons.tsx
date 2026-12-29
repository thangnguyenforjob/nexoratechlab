export default function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <div className="verdict">
      <div className="pros">
        <h2>What we like</h2>
        <ul>
          {pros.map((pro) => (
            <li key={pro}>{pro}</li>
          ))}
        </ul>
      </div>
      <div className="cons">
        <h2>What we don’t</h2>
        <ul>
          {cons.map((con) => (
            <li key={con}>{con}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
