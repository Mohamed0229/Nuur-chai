import { Button } from '../components/Button.jsx';
import { LotusIcon, LeafIcon, CupIcon, GiftIcon, StarOrnament } from '../components/Icons.jsx';
import { StoryImage } from '../components/StoryImage.jsx';
import './pages.css';

const VALUES = [
  { icon: LeafIcon,  title: 'PUUR & EERLIJK',     text: 'Wij selecteren alleen de fijnste, biologische ingrediënten — zonder kunstmatige toevoegingen.' },
  { icon: LotusIcon, title: 'WORTELS IN TRADITIE', text: 'Onze recepten eren generaties van chai-wijsheid uit India, Iran en de Levant.' },
  { icon: CupIcon,   title: 'EEN DAGELIJKS RITUEEL', text: 'Wij geloven dat thee méér is dan een drankje. Het is een moment van bezinning en warmte.' },
  { icon: GiftIcon,  title: 'MET LIEFDE VERPAKT',  text: 'Elk pakje is met zorg samengesteld — een klein cadeau aan jezelf, of aan iemand die je dierbaar is.' },
];

export default function Over() {
  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="page-hero__lotus"><LotusIcon size={56} /></span>
          <span className="kicker">OVER NOOR CHAI</span>
          <h1>EEN MOMENT VAN LICHT</h1>
          <p>
            Noor is Perzisch voor 'licht'. Wij zien chai als een klein, dagelijks ritueel —
            een moment waarin warmte, geur en stilte samenkomen tot iets weldadigs.
          </p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container two-col">
          <div className="about-image">
            <StoryImage />
          </div>
          <div>
            <span className="kicker">ONS VERHAAL</span>
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>VAN GENERATIE OP GENERATIE</h2>
            <span className="divider"><StarOrnament size={12} /></span>
            <div className="prose" style={{ marginTop: '1rem' }}>
              <p>
                Noor Chai werd geboren uit een herinnering — die van een grootmoeder die elke ochtend chai zette in een koperen pot. De geur van kardemom die het huis vulde, de zachtheid waarmee zij specerijen sloeg in een houten vijzel, de eerste warme slok bij het ochtendlicht.
              </p>
              <p>
                Wij dragen die herinnering verder. Onze blends zijn gemaakt volgens traditionele recepten, met ingrediënten die we rechtstreeks halen bij kleine telers in India, Iran en Marokko. Niets is geforceerd, niets is gehaast — alles ademt zorg.
              </p>
              <p>
                In een wereld die voortraast, is chai ons antwoord. Een pauze. Een uitnodiging om even stil te staan en te genieten van een moment van licht.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark" id="ingredienten">
        <div className="container">
          <div className="section-head">
            <span className="kicker">ONZE WAARDEN</span>
            <h2 className="section-title" style={{ color: 'var(--color-text-light)' }}>WAAR WIJ VOOR STAAN</h2>
            <span className="divider"><StarOrnament size={12} /></span>
          </div>
          <div className="value-grid">
            {VALUES.map((v) => (
              <div className="value-card" key={v.title}>
                <span className="value-card__icon"><v.icon size={40} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="section-head">
            <span className="kicker">AMBACHT & TRADITIE</span>
            <h2 className="section-title">DE KUNST VAN HET BLENDEN</h2>
            <span className="divider"><StarOrnament size={12} /></span>
          </div>
          <div className="prose">
            <p>
              Elke blend begint met een idee — een moment, een geur, een herinnering die we willen vangen. Daarna volgt het ambachtelijke werk: het selecteren van enkelvoudige theeën, het balanceren van specerijen, het rusten laten van de mix zodat aroma's kunnen samensmelten. Niet één van onze theeën rolt zomaar van een lopende band. Ze worden geboren in kleine batches, geproefd, bijgesteld, en pas verpakt als ze precies zijn zoals ze moeten zijn.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Klaar om jouw moment van licht te vinden?</h2>
        <p>Verken onze collectie en ontdek de chai die bij jou past.</p>
        <Button to="/collectie" variant="cream" size="md" arrow>Naar de collectie</Button>
      </section>
    </div>
  );
}
