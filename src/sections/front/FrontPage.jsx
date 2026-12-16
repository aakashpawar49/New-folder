import profile from '@/data/profile';
import FitText from '@/components/ui/FitText';
import RichText from '@/components/ui/RichText';
import XRef from '@/components/ui/XRef';
import PerformanceFigure from '@/sections/front/PerformanceFigure';
import { codeRange, REVISION } from '@/lib/codes';

const { name, title, stack, location, description, features } = profile;

const ColumnHead = ({ id, children, note }) => (
  <h2 id={id} className="t-head flex items-baseline justify-between gap-4 border-b-2 border-ink pb-2 text-2xl">
    {children}
    {note ? <span className="t-code text-[0.8125rem] tracking-normal normal-case">{note}</span> : null}
  </h2>
);

// Front page of the sheet: the title band, then features, description and the performance figure.
// The front-* class names are hooks for the short-screen rule in index.css.
const FrontPage = () => (
  <div id="top">
    <div className="border-b-2 border-ink bg-mark">
      <div className="front-band wrap pt-5 pb-5 sm:pt-6">
        <h1>
          <span className="sr-only">{name}</span>
          {/* One line from tablet up; on phones each word is its own full-width line. */}
          <span aria-hidden="true" className="hidden sm:block">
            <FitText className="t-band" initial={17.95}>
              {name}
            </FitText>
          </span>
          <span aria-hidden="true" className="grid gap-[2.5vw] sm:hidden">
            {name.split(' ').map((word) => (
              <FitText key={word} className="t-band">
                {word}
              </FitText>
            ))}
          </span>
        </h1>
        <div className="front-band-line mt-5 flex flex-col gap-1.5 lg:flex-row lg:items-baseline lg:justify-between lg:gap-8">
          {/* Role and stack share a line where there is room, and take a line each on phones. */}
          <p className="text-[clamp(1.125rem,1.85vw,1.625rem)] leading-tight font-[650] font-stretch-90%">
            <span className="max-sm:block">{title}</span>
            <span className="max-sm:hidden"> · </span>
            <span className="max-sm:block sm:whitespace-nowrap">{stack.join(', ')}</span>
          </p>
          <p className="text-sm font-medium whitespace-nowrap">
            Data sheet · Rev. {REVISION} · {location}
          </p>
        </div>
      </div>
    </div>

    <div className="wrap grid lg:grid-cols-[1.05fr_0.95fr_1.1fr]">
      <section
        aria-labelledby="features-title"
        className="front-col front-features border-ink pt-4 pb-10 lg:border-r lg:pt-6 lg:pr-8"
      >
        <ColumnHead id="features-title" note={codeRange(features)}>
          Features
        </ColumnHead>
        <ol>
          {features.map((feature) => (
            <li
              key={feature.code}
              className="grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-baseline gap-x-2 border-b border-rule py-2.5"
            >
              <span className="t-code text-[0.8125rem] text-dim">{feature.code}</span>
              <span className="text-pretty">
                <RichText text={feature.text} />
              </span>
              <span className="pl-2 text-[0.9375rem]">
                {feature.refs.map((code) => (
                  <XRef key={code} code={code} />
                ))}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="description-title"
        className="front-col order-first border-ink pt-6 pb-7 lg:order-0 lg:border-r lg:px-8 lg:pb-10"
      >
        <ColumnHead id="description-title">Description</ColumnHead>
        <p className="mt-4 max-w-[52ch] text-[1.0625rem] leading-[1.55]">{description}</p>
        <div className="no-print mt-6 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-solid">
            View projects
          </a>
          <a href="#contact" className="btn btn-line">
            Get in touch
          </a>
        </div>
      </section>

      <section aria-labelledby="performance-title" className="front-col pt-6 pb-12 lg:pl-8">
        <ColumnHead id="performance-title" note="Fig. 1">
          Typical performance
        </ColumnHead>
        <PerformanceFigure />
      </section>
    </div>
  </div>
);

export default FrontPage;
