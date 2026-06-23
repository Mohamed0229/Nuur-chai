import { Button } from '../components/Button.jsx';
import { LotusIcon, StarOrnament } from '../components/Icons.jsx';
import './pages.css';

const RITUALS = [
  {
    time: 'OCHTENDRITUEEL',
    title: 'Het ontwaken van de zintuigen',
    text: 'Begin de dag met onze Royal Masala Chai. De kruidige warmte van kardemom en gember wekt zachtjes je lichaam — een moment voor jezelf, voordat de wereld om je heen wakker wordt.',
    tip: 'Tip: drink op een lege maag voor maximale werking — of combineer met een lichte havermoutpap.',
  },
  {
    time: 'MIDDAGRUST',
    title: 'Een pauze in het licht',
    text: 'Op het hoogtepunt van de dag bestaat geen beter geschenk dan tien minuten stilte. Onze Rose Cardamom Chai brengt verfijning aan deze pauze — bloemig, zacht, ontspannend.',
    tip: 'Tip: serveer in een mooi porseleinen kopje en eet er een gedroogde dadel of een stukje pure chocolade bij.',
  },
  {
    time: 'AVONDRITUEEL',
    title: 'Het zachte uitschakelen',
    text: 'Wanneer de zon ondergaat, kies dan voor onze caffeïnevrije Golden Turmeric Chai. Kurkuma en kaneel kalmeren lichaam en geest — een uitnodiging om los te laten, te ademen en te rusten.',
    tip: 'Tip: bereid met warme plantaardige melk en een lepeltje honing voor extra zachtheid.',
  },
  {
    time: 'WEEKEND RITUAL',
    title: 'Samen zijn rond een pot',
    text: 'Chai is een drankje dat verbindt. Zet een grote pot, nodig vrienden of familie uit, en deel verhalen rond de tafel. Onze Saffron Spice Chai is gemaakt voor deze trage zondagmiddagen.',
    tip: 'Tip: brouw een dubbele portie en serveer met Perzische koekjes of pistache-baklava.',
  },
];

const STEPS = [
  { n: '01', title: 'Verwarm water', text: '200ml water in een kleine pan tot het tegen de kook aan zit.' },
  { n: '02', title: 'Voeg chai toe', text: '1 theelepel Noor Chai blend toevoegen en 3–4 minuten zachtjes laten trekken.' },
  { n: '03', title: 'Schenk melk', text: '100ml melk (of plantaardig alternatief) erbij, breng samen tot tegen de kook.' },
  { n: '04', title: 'Zeef & geniet', text: 'Door een fijne zeef gieten in je favoriete kopje. Eventueel zoeten met honing of suiker.' },
];

export default function Rituals() {
  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="page-hero__lotus"><LotusIcon size={56} /></span>
          <span className="kicker">CHAI RITUALS</span>
          <h1>RITUALS</h1>
          <p>
            Chai is meer dan een drankje. Het is een ritueel — een manier om de dag te markeren met
            warmte, geur en aandacht. Ontdek vier momenten waarop chai het verschil maakt.
          </p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className="section-head">
            <span className="kicker">VIER MOMENTEN</span>
            <h2 className="section-title">Een chai voor elk uur</h2>
            <span className="divider"><StarOrnament size={12} /></span>
          </div>

          <div className="product-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
            {RITUALS.map((r) => (
              <article className="ritual-card" key={r.title}>
                <span className="ritual-card__time">{r.time}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <p className="ritual-card__tip">{r.tip}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark" id="bereiding">
        <div className="container">
          <div className="section-head">
            <span className="kicker">DE PERFECTE BEREIDING</span>
            <h2 className="section-title" style={{ color: 'var(--color-text-light)' }}>HOE BEREID JE DE PERFECTE CHAI</h2>
            <span className="divider"><StarOrnament size={12} /></span>
          </div>

          <div className="steps-list">
            {STEPS.map((s) => (
              <div className="steps-list__step" key={s.n}>
                <span>{s.n}</span>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light" id="faq">
        <div className="container">
          <div className="section-head">
            <span className="kicker">VEELGESTELDE VRAGEN</span>
            <h2 className="section-title">Goed om te weten</h2>
            <span className="divider"><StarOrnament size={12} /></span>
          </div>
          <div className="prose">
            <p><strong>Bevat Noor Chai cafeïne?</strong><br />Onze klassieke en bloemige blends bevatten zwarte thee, dus mild cafeïnehoudend. Wellness-varianten zoals Golden Turmeric Chai zijn cafeïnevrij.</p>
            <p><strong>Hoe bewaar ik mijn chai?</strong><br />Bewaar de chai in de originele luchtdichte verpakking, op een droge en donkere plek. Vermijd direct zonlicht.</p>
            <p><strong>Welke melk past het beste?</strong><br />Volle melk geeft de meest authentieke chai-ervaring. Plantaardig kan ook prima — wij raden haver- of amandelmelk aan.</p>
            <p id="verzending"><strong>Wat zijn de verzendkosten?</strong><br />Verzending binnen Nederland kost €3,95. Vanaf €40 verzenden wij gratis. Bestellingen vóór 16:00 worden dezelfde werkdag verzonden.</p>
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Button to="/collectie" variant="filled" arrow>Naar de collectie</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
