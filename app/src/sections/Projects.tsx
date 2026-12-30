import { ArrowUpRight, Github, Play } from 'lucide-react';

interface MediumProject {
  id: string;
  dark?: boolean;
  kicker: string;
  title: string;
  award?: string;
  description: string;
  points: string[];
  tech: string[];
  media: { video: string } | { image: string; alt: string };
  github?: string;
  note?: string;
}

const mediumProjects: MediumProject[] = [
  {
    id: 'goldcoast',
    kicker: 'AI Marketing Studio for Local Businesses',
    title: 'Goldcoast',
    award: 'Council District 9 Champion, LA Vision Hacks',
    description: 'Turns nearby events into cited, on-brand Instagram creatives for independent cafes and restaurants. The owner approves every post on the web or Telegram. I led the four-person team.',
    points: ['Review-ready creative in 76 s median, at $0.21 each', 'Vision-LLM judge cut defective creatives reaching review from 65% to 0% across 20 paired briefs', 'Multi-agent pipeline on a durable PostgreSQL job queue'],
    tech: ['Gemini', 'FastAPI', 'PostgreSQL', 'React', 'Tavily', 'Telegram'],
    media: { image: '/images/goldcoast-studio.webp', alt: 'Goldcoast workspace showing a campaign brief beside a cafe brand kit' },
    github: 'https://github.com/gamefreakoneone/Goldcoast',
  },
  {
    id: 'giftr',
    dark: true,
    kicker: 'Tinder for Gifting',
    title: 'Giftr',
    award: 'Grand Prize, Product.ai Holiday Shopping MCP Hackathon',
    description: 'Set a private budget and send a friend a link. They swipe through 20 gift ideas without seeing prices, and AI agents turn their taste into a shortlist you can afford. Built in one day with Yasaman Forouzesh.',
    points: ['Agents read live prices and photos from store pages', 'Discounts appear only if verified and working in at least 60% of real checkouts', 'Price math runs in deterministic code, not the LLM'],
    tech: ['MCP', 'FastAPI', 'Azure OpenAI', 'Tavily'],
    media: { image: '/images/giftr-swipe.webp', alt: 'Giftr swipe screen with a product card and like, pass and undo buttons' },
    github: 'https://github.com/gamefreakoneone/GIftr',
  },
  {
    id: 'ripple',
    dark: true,
    kicker: 'Home Accessibility Simulator',
    title: 'Ripple',
    description: "After my grandfather's knee surgery, we rearranged his apartment to help him recover. Within a week, the new layout was getting in his way. Ripple lets families rehearse everyday tasks before a loved one comes home, starting from a room photo and a description of how they move.",
    points: ['Four AI subagents simulate mobility, visibility, accessibility and daily routine', 'Checks clips for errors, retries unreliable scenes and flags what is still uncertain', 'One report with timestamped clips, suggested changes and a proposed layout'],
    tech: ['FastPAN', 'Gemini', 'FastAPI', 'React', 'FFmpeg'],
    media: { video: 'TV68X3njs4c' },
    github: 'https://github.com/gamefreakoneone/Ripple',
    note: 'Simulations are hypotheses to explore, not a guarantee of safety.',
  },
  {
    id: 'flexgrid',
    kicker: 'Virtual Power Plant',
    title: 'FlexGrid',
    award: 'Energy and Grid Category Winner, USC Dual Use Hackathon',
    description: 'When the grid runs short, operators often cut power to whole neighborhoods. FlexGrid coordinates home batteries, EV chargers, water heaters and thermostats to shed load instead. Built in 48 hours with Aditya Arunkumar Dawale, Niteesh Putta and Leo Chen.',
    points: ['Constraint-based optimizer allocates cuts across districts', 'Medical loads, EV ready times and battery reserves stay protected', 'Operator dispatch console paired with a homeowner app'],
    tech: ['Python', 'FastAPI', 'Optimization'],
    media: { video: 'Hpp1WxQDC6A' },
    github: 'https://github.com/physicist7997/Project-FlexGrid',
    note: 'Proof of concept. Impact was modeled, not deployed on a live grid.',
  },
  {
    id: 'probeiq',
    kicker: 'Real-Time Voice Tutor',
    title: 'ProbeIQ',
    description: 'A voice-first interactive media explanation platform where learners watch procedure videos and ask contextual questions in real time.',
    points: ['~1 s interrupt-to-answer latency', '73% correct-segment retrieval', 'Sub-10 ms Moss lookups'],
    tech: ['LiveKit', 'Next.js', 'Python', 'Deepgram', 'MiniMax', 'Moss'],
    media: { video: 'HHxjOoI9ISo' },
    github: 'https://github.com/gamefreakoneone/ProbeIQ_Remix',
  },
  {
    id: 'darkness',
    dark: true,
    kicker: 'AI-Powered Beat-Em-Up Game',
    title: 'Defeat the Darkness',
    description: 'A real-time multimodal AI game where every playthrough is unique, combining image generation, structured output, and live voice streaming.',
    points: ['5 concurrent Gemini Pro calls', 'Self-correcting LLM-as-a-Judge pipeline', 'Real-time voice-driven boss battles'],
    tech: ['Gemini API', 'React', 'FastAPI', 'WebSockets'],
    media: { video: 'IfepmZUKTZI' },
    github: 'https://github.com/gamefreakoneone/all-your-base-is-ours',
  },
];

const projectLinks = {
  memoria: { github: 'https://github.com/gamefreakoneone/Project-Memoria_Dementia-Assistant', watch: 'https://youtu.be/Vg1PW2EBVL8', devpost: 'https://devpost.com/software/project-memoria-the-dementia-assistant' },
  hate: { github: 'https://github.com/gamefreakoneone/Ctrl-Alt-Del-Hate' },
  reader: { github: 'https://github.com/gamefreakoneone/Where-we-left-off-reader' },
};

function Action({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="project-action" href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight /></a>;
}

function MediumCard({ project }: { project: MediumProject }) {
  const { media } = project;
  return (
    <article className={`project-medium ${project.id}${project.dark ? ' is-dark' : ''}`}>
      <div className="project-media">
        {'video' in media
          ? <iframe src={`https://www.youtube.com/embed/${media.video}`} title={`${project.title} demo`} loading="lazy" allowFullScreen />
          : <img loading="lazy" src={media.image} alt={media.alt} />}
      </div>
      <div className="project-body">
        <p className="project-kicker">{project.kicker}</p>
        <h3>{project.title}</h3>
        {project.award && <p className="project-award">{project.award}</p>}
        <p>{project.description}</p>
        <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
        <div className="tech-list">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
        <div className="project-actions">
          {project.github && <Action href={project.github}>Code</Action>}
          {'video' in media && <Action href={`https://youtu.be/${media.video}`}>Watch</Action>}
        </div>
        {project.note && <p className="project-note">{project.note}</p>}
      </div>
    </article>
  );
}

function MemoriaFeature() {
  return (
    <article className="project-feature memoria" aria-labelledby="memoria-title">
      <div className="project-media"><iframe src="https://www.youtube.com/embed/Vg1PW2EBVL8" title="Project Memoria proactive memory and safety agent demo" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div>
      <div className="project-body">
        <p className="project-kicker">Proactive Memory &amp; Safety Agent</p>
        <h3 id="memoria-title">Project Memoria</h3>
        <p className="project-award">Best of Multimodal Understanding, Amazon Nova AI Hackathon</p>
        <p>A dementia-support prototype that helps patients find objects, recall recent events, and receive proactive reminders and evidence-grounded safety guidance.</p>
        <ul>
          <li>Proactive safety warnings, morning reports, and time/event-triggered reminders</li>
          <li>Grounded object finding and activity recall with visible supporting evidence</li>
          <li>Durable patient memory across conversations, profile facts, and reminders</li>
          <li>0.923 mAP@0.5 custom YOLO fall detection</li>
        </ul>
        <div className="tech-list"><span>Qwen Cloud</span><span>FastAPI</span><span>React</span><span>MongoDB</span><span>ChromaDB</span><span>YOLO</span></div>
        <div className="project-actions"><Action href={projectLinks.memoria.github}><Github /> View source</Action><Action href={projectLinks.memoria.watch}><Play /> Watch</Action><Action href={projectLinks.memoria.devpost}>Devpost</Action></div>
        <p className="project-disclaimer">Functional prototype—not a medical device or emergency-response replacement.</p>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="projects section-frame content-section">
      <header className="section-heading projects-heading"><h2>Selected<br />projects</h2><p>AI systems, voice intelligence, and human-centered technologies—built to solve real problems.</p><span>01—09</span></header>

      <MemoriaFeature />
      <div className="project-pair">
        {mediumProjects.map((project) => <MediumCard key={project.id} project={project} />)}
      </div>

      <div className="project-compact-list">
        <article className="project-compact"><img loading="lazy" src="/images/ctrl-alt-del-poster.webp" alt="Amogh and collaborator presenting the Ctrl+Alt+Del Hate research poster" /><div><p className="project-kicker">Explainable Hate Speech Detection</p><h3>Ctrl+Alt+Del Hate</h3><p>A multi-task hate speech detection model that goes beyond binary classification. LoRA-finetuned LLaMA-3.2-1B to identify target demographics and score toxicity severity.</p><ul><li>83.7% multi-class accuracy</li><li>0.80 Spearman correlation</li><li>Three-task shared encoder</li></ul><div className="tech-list"><span>LLaMA</span><span>LoRA</span><span>PyTorch</span><span>Hugging Face</span></div><Action href={projectLinks.hate.github}>Code</Action></div></article>
        <article className="project-compact reverse"><img loading="lazy" src="/images/where-we-left-off.webp" alt="Where We Left Off reading companion interface" /><div><p className="project-kicker">AI Reading Companion</p><h3>Where We Left Off</h3><p>A spoiler-protected reading companion that knows exactly where you are in a book, using chapter-aware RAG with ChromaDB metadata filtering.</p><ul><li>711 tokens per question on a full novel, 52× less than sending the book</li><li>96% answer accuracy on 80 questions</li><li>Interactive PDF reader with relationship graphs</li></ul><div className="tech-list"><span>LangChain</span><span>LangGraph</span><span>ChromaDB</span><span>Next.js</span><span>FastAPI</span></div><Action href={projectLinks.reader.github}>Code</Action></div></article>
      </div>
    </section>
  );
}
