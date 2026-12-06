import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from '../components/icons';
import { Blossom } from '../components/motifs';
import { Phrases } from '../components/Phrases';
import { CampusPlate } from '../components/Plate';
import { useDocumentTitle } from '../components/page';
import { display } from '../data/display-copy';
import { snapshot, story } from '../data/festival';
import { poster } from '../data/poster-copy';
import { gsap, MOTION, useGSAP } from '../motion/gsap';
import { PetalStorm } from '../motion/PetalStorm';
import '../styles/home.css';

/** 即時導向: each second-edition milestone with what a visitor can do about it now. */
const steps = story.timeline.map((step) => ({
  ...step,
  to: step.id ? `/news/${step.id}` : '/play',
  action: step.id ? '閱讀公告' : '安裝集章 App',
}));

const [pine, sakura] = story.meanings;
const meanings = [
  { ...pine, words: display.home.pineWords, tone: 'is-pine' },
  { ...sakura, words: display.home.sakuraWords, tone: 'is-sakura' },
];

export default function HomePage() {
  useDocumentTitle('');
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // The one scroll moment: the slogan opens line by line, once. The hero's petal
      // storm is the only other motion on this page.
      mm.add(MOTION, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: '.manifesto', start: 'top 70%', once: true } })
          .fromTo(
            '.manifesto-slogan .line',
            { clipPath: 'inset(0% 50% 0% 50%)', autoAlpha: 0 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              autoAlpha: 1,
              duration: 1,
              ease: 'power2.inOut',
              stagger: 0.3,
            },
          )
          .from('.manifesto-body', { autoAlpha: 0, duration: 0.8, ease: 'power1.out' }, '-=0.4');
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <main ref={root} id="route-content" tabIndex={-1} className="home">
      <section className="hero" aria-labelledby="home-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hero-meta">
              {poster.school}
              <span aria-hidden="true">／</span>
              {poster.edition}
              {display.home.kind}
            </p>
            <h1
              className="display hero-title"
              id="home-title"
              aria-label="松櫻祭，國立中央大學第二屆春日校園祭典"
            >
              {poster.wordmark}
            </h1>
            <p className="hero-lede">{story.edition.text}</p>
            <div className="actions">
              <Link className="button" to={steps[0].to}>
                {`${steps[0].title}公告`}
                <ArrowUpRightIcon size={16} weight="bold" aria-hidden="true" />
              </Link>
              <Link className="button button-ghost" to="/about">
                關於我們
              </Link>
            </div>
          </div>
          {/* The picture: petals burst from the blossom on pine ink (松 × 櫻) and drift off. */}
          <div className="hero-window">
            <Blossom className="hero-blossom" />
            <PetalStorm origin={[0.5, 0.5]} />
          </div>
          <dl className="hero-ledger">
            <div>
              <dt>狀態</dt>
              <dd>{story.edition.status}</dd>
            </div>
            {story.edition.fields.map((field) => (
              <div key={field.name}>
                <dt>{field.name}</dt>
                <dd>{field.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 小副標: the festival's idea as a two-line slogan, its story beneath. */}
      <section className="manifesto" aria-labelledby="slogan">
        <div className="wrap manifesto-inner">
          <h2 className="display manifesto-slogan" id="slogan">
            {display.home.subtitle.map((line) => (
              <span className="line" key={line}>
                {line}
              </span>
            ))}
          </h2>
          <p className="manifesto-body">
            {story.story}
            {story.intro}
          </p>
        </div>
      </section>

      <section className="creed" aria-labelledby="meanings-title">
        <div className="wrap">
          <h2 className="sr-only" id="meanings-title">
            {display.sections.meaning}
          </h2>
          <div className="creed-grid">
            {meanings.map((m) => (
              <article className={`creed-item ${m.tone}`} key={m.name}>
                <p className="display creed-glyph" aria-hidden="true">
                  {m.name}
                </p>
                <p className="display creed-words">{m.words}</p>
                <h3 className="display creed-title">
                  <Phrases text={m.title} />
                </h3>
                <p>{m.text}</p>
              </article>
            ))}
          </div>
          <Link className="text-link" to="/about">
            松櫻祭的故事
            <ArrowUpRightIcon size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="now" id="now" aria-labelledby="now-title">
        <div className="wrap now-grid">
          <div className="now-head">
            <h2 className="display now-title" id="now-title">
              {display.home.now.join('')}
            </h2>
            <p>
              第二屆{story.edition.status}。{story.edition.text}
            </p>
          </div>
          <ol className="board">
            {steps.map((step) => (
              <li key={step.title}>
                <Link className={step.id ? 'board-row is-done' : 'board-row'} to={step.to}>
                  <span className="display board-title">{step.title}</span>
                  <span className="board-when">{step.when}</span>
                  <span className="board-action">
                    {step.action}
                    <ArrowUpRightIcon size={18} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="campus" aria-labelledby="campus-title">
        <div className="wrap">
          <CampusPlate className="campus-plate" />
        </div>
        <div className="wrap campus-copy">
          <h2 className="display campus-title" id="campus-title">
            {display.home.campus}
          </h2>
          <p>{story.places[0].text}</p>
          <div className="actions">
            <Link className="button" to="/map">
              活動地圖
            </Link>
            <Link className="button button-ghost" to="/play">
              實景集章
            </Link>
          </div>
        </div>
      </section>

      <section className="partners-home" aria-labelledby="partners-title">
        <div className="wrap partners-grid">
          <h2 className="display partners-title" id="partners-title">
            {display.home.partners}
          </h2>
          <div className="partners-copy">
            <p>{snapshot.sponsors[0].note}</p>
            <div className="actions">
              <Link className="text-link" to="/partners">
                合作單位
                <ArrowUpRightIcon size={16} aria-hidden="true" />
              </Link>
              <Link className="text-link" to="/news/partner-shops">
                特約商店公告
                <ArrowUpRightIcon size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
