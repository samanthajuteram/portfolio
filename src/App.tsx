import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Dialog} from '@astryxdesign/core/Dialog';
import {Poster} from './Posters';
import {DoodleFilm, GolfChart, OriginMap} from './Scenes';
import {archive, credits, projects, school, site, skills, type Project} from './content';

const out = {target: '_blank', rel: 'noopener noreferrer'};

function Hero() {
  return <header className="hero" id="top">
    {site.heroVideo && <video className="heroVideo" src={site.heroVideo} autoPlay muted loop playsInline aria-hidden="true" />}
    <div className="curtain left" aria-hidden="true" /><div className="curtain right" aria-hidden="true" /><div className="valance" aria-hidden="true" />
    <div className="theater">
      <h1>Samantha Juteram</h1>
      <div className="sign"><div className="bulbs" aria-hidden="true" /><div className="board">
        <p className="big">DATA SCIENTIST + ANALYST</p>
        <p>NOW SHOWING</p>
        <p><b>5 PICTURES</b> ON 1 SCREEN</p>
      </div></div>
      <div className="row">
        <Button label="See the projects" variant="primary" size="lg" href="#now-showing" />
        {site.resume && <Button label="Resume" variant="secondary" size="lg" href={site.resume} {...out} />}
        <Button label="Get in touch" variant="secondary" size="lg" href="#box-office" />
      </div>
    </div>
  </header>;
}

function Details({p, close}: {p: Project; close: () => void}) {
  return <div className="details">
    <div className="closeRow"><Button label="Close" variant="secondary" onClick={close} /></div>
    <div className="detailsPoster"><Poster p={p} /></div>
    <div className="detailsText">
      <h2>{p.title}</h2><p className="plain">{p.plain}</p>
      <h3>The question</h3><p>{p.question}</p>
      <h3>What I did</h3><p>{p.did}</p>
      <h3>{p.id === 'trip' ? 'What I can show' : p.id === 'scheduler' ? 'How it decides' : 'What I found'}</h3><p>{p.found}</p>
      {p.reshoot && <><h3>What I’d reshoot</h3><p>{p.reshoot}</p></>}
      <h3>Made with</h3><p>{p.tools}</p>
      {p.credit && <p className="credit">{p.credit}</p>}
      {p.code && <div className="row"><Button label="View the code" variant="primary" href={p.code} {...out} /></div>}
    </div>
  </div>;
}

function Card({p, open, big}: {p: Project; open: (p: Project) => void; big?: boolean}) {
  return <button className={big ? 'card feature' : 'card'} onClick={() => open(p)} aria-haspopup="dialog">
    <Poster p={p} />
    <span className="cardText"><span className="cardTitle">{p.plain}</span><span className="logline">{p.logline}</span><span className="more">Read about it</span></span>
  </button>;
}

const Roll = ({rows}: {rows: typeof credits}) => <ul className="roll">{rows.map(c => <li key={c.role + c.when}>
  <span className="when">{c.when}</span><div><h3>{c.role}</h3><p className="where">{c.where}</p>{c.text && <p>{c.text}</p>}</div></li>)}</ul>;

function BoxOffice() {
  const [said, setSaid] = useState('Copy email');
  const copy = async () => {try {await navigator.clipboard.writeText(site.email); setSaid('Copied');} catch {setSaid('Select the address to copy it');} setTimeout(() => setSaid('Copy email'), 2500);};
  return <section className="box" id="box-office">
    <div className="ticket">
      <div className="stub" aria-hidden="true"><span>Admit one</span></div>
      <div className="ticketMain">
        <h2>Let’s talk</h2>
        <p>I’m looking for a full-time data role starting in late January or early February 2027. I’m in California and happy to move anywhere in the country.</p>
        <a className="email" href={`mailto:${site.email}`}>{site.email}</a>
        <div className="row"><Button label={said} variant="primary" size="lg" onClick={copy} /><Button label="LinkedIn" size="lg" href={site.linkedin} {...out} /><Button label="GitHub" size="lg" href={site.github} {...out} />{site.resume && <Button label="Resume" size="lg" href={site.resume} {...out} />}</div>
      </div>
    </div>
  </section>;
}

export default function App() {
  const [open, setOpen] = useState<Project | null>(null);
  return <>
    <a className="skip" href="#now-showing">Skip to projects</a>
    <nav aria-label="Main"><a href="#top" className="brand">Samantha Juteram</a><span><a href="#now-showing">Projects</a><a href="#credits">Experience</a><a href="#origin">About</a><a href="#box-office">Contact</a></span></nav>
    <Hero />
    <main>
      <section className="now" id="now-showing"><div className="wrap">
        <h2>Now showing</h2>
        <Card p={projects[0]} open={setOpen} big />
        <div className="posters">{projects.slice(1).map(p => <Card key={p.id} p={p} open={setOpen} />)}</div>
      </div></section>

      <section className="short"><div className="wrap split">
        <div><h2>Short film: a cat becomes a clock</h2><p>Drag the slider. Every frame was drawn by the model Sophia Thompson and I trained, and it never saw a half-cat, half-clock. It had to make those up.</p><Button label="How it works" onClick={() => setOpen(projects[2])} /></div>
        <DoodleFilm />
      </div></section>

      <section className="fairway"><div className="wrap split wide">
        <GolfChart />
        <div><h2>Drive for show, putt for dough? Not quite.</h2><p>My dad and I have been debating this one for a decade: is it the long game or the short game? So I finally brought data. Switch between the two charts and you’ll see scores follow the long game much more closely.</p>
          <dl><div><dt>Long game</dt><dd>0.64 strokes</dd></div><div><dt>Short game</dt><dd>0.43 strokes</dd></div></dl><p className="small">Strokes saved per round for a one standard deviation improvement, from my Bayesian model of the 2018 season.</p><Button label="Read the analysis" onClick={() => setOpen(projects[3])} /></div>
      </div></section>

      <section className="vault"><div className="wrap"><h2>From the vault</h2><ul>{archive.map(a => <li key={a.title}><h3>{a.title}</h3><p>{a.text}</p><p className="small">{a.tools}</p>{a.code ? <Button label="View the code" href={a.code} {...out} /> : <span />}</li>)}</ul></div></section>

      <section className="credits" id="credits"><div className="wrap"><h2>Previously seen in</h2><Roll rows={credits} /><h2 className="sub">Trained at</h2><Roll rows={school} />
        <h2 className="sub">The crew</h2><dl className="skills">{skills.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div></section>

      <section className="about" id="origin"><div className="wrap">
        <div className="aboutTop"><div className="still"><img src="./img/samantha.jpg" alt="Samantha Juteram, smiling, in clear-framed glasses" width="335" height="320" /></div><div><h2>Origin story</h2><p>I liked mathematics because it had rules: a method, a structure, and an answer that’s either right or wrong. Data science is where I get to point that at real problems. When something catches my interest I go all in until I’m basically a mini expert on it. The cinema is my favorite place, which you may have worked out by now.</p></div></div>
        <OriginMap />
      </div></section>
      <BoxOffice />
    </main>
    <footer><p className="end">The End</p><p>No popcorn was harmed. <a href="#top">Watch it again</a></p></footer>
    <Dialog isOpen={!!open} onOpenChange={v => !v && setOpen(null)} width="min(940px, calc(100vw - 24px))" maxHeight="90dvh" padding={0}>{open && <Details p={open} close={() => setOpen(null)} />}</Dialog>
  </>;
}
