const wins = [
  { award: 'Grand Prize', event: 'Product.ai Holiday Shopping MCP Hackathon', project: 'Giftr', team: 'Team of 2' },
  { award: 'Energy and Grid Category Winner', event: 'USC Dual Use Hackathon', project: 'FlexGrid', team: 'Team of 4' },
  { award: 'Council District 9 Champion', event: 'LA Vision Hacks', project: 'Goldcoast', team: 'Team of 4' },
  { award: 'Best of Multimodal Understanding', event: 'Amazon Nova AI Hackathon', project: 'Project Memoria', team: 'Solo' },
  { award: 'Category Disruptor', event: 'USC Iovine and Young Academy Vibe Coding Hackathon', project: 'Industry–student capstone platform', team: 'Team of 3' },
];

export default function Wins() {
  return (
    <section id="wins" className="wins content-section" aria-labelledby="wins-title">
      <header className="section-heading wins-heading"><h2 id="wins-title">Hackathon<br />wins</h2><p>Short deadlines, good teammates, and demos that had to work live.</p></header>
      <ol className="wins-list">
        {wins.map((win) => (
          <li key={win.project}>
            <h3>{win.award}</h3>
            <p>{win.event}</p>
            <p className="wins-project"><strong>{win.project}</strong><span>{win.team}</span></p>
          </li>
        ))}
      </ol>
      <div className="wins-photos">
        <figure><img loading="lazy" src="/images/flexgrid-team.webp" alt="Amogh and four others standing together after the USC Dual Use Hackathon" /><figcaption>FlexGrid, USC Dual Use Hackathon</figcaption></figure>
        <figure><img loading="lazy" src="/images/giftr-grand-prize.webp" alt="Amogh and teammate Yasaman Forouzesh holding the Grand Prize certificate for Giftr" /><figcaption>Giftr, with Yasaman Forouzesh</figcaption></figure>
        <figure><img loading="lazy" src="/images/flexgrid-board.webp" alt="Amogh standing beside the FlexGrid poster board and live demo" /><figcaption>Demo day for FlexGrid</figcaption></figure>
      </div>
    </section>
  );
}
