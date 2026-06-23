import { Button } from '../components/Button.jsx';
import { LotusIcon } from '../components/Icons.jsx';
import './pages.css';

export default function NotFound() {
  return (
    <section className="section section-light">
      <div className="container notfound page-enter">
        <span style={{ color: 'var(--color-accent)', display: 'inline-flex' }}><LotusIcon size={64} /></span>
        <h1>404</h1>
        <h2 className="section-title">Deze pagina is verloren in de mist</h2>
        <p style={{ color: 'var(--color-text-muted-dark)', margin: '1rem auto 2rem', maxWidth: 480 }}>
          De pagina die je zoekt bestaat niet of is verplaatst. Wellicht is dit een mooi moment voor een kopje chai.
        </p>
        <Button to="/" variant="filled" arrow>Terug naar home</Button>
      </div>
    </section>
  );
}
