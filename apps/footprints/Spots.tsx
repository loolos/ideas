/** Highlights written as "名稱：一句話". */
export function Spots({ spots }: { spots: string[] }) {
  if (spots.length === 0) return null;
  return (
    <ul className="fp-spots">
      {spots.map((s) => {
        const [name, ...rest] = s.split('：');
        return (
          <li key={s}>
            <strong>{name}</strong>
            {rest.length > 0 && <span>{rest.join('：')}</span>}
          </li>
        );
      })}
    </ul>
  );
}
