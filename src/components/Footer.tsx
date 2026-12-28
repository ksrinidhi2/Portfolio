import { site } from '../data/site'
import '../styles/footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__star" aria-hidden="true">✦</span>
      <span className="footer__name">{site.name}</span>
      <span className="footer__sep" aria-hidden="true">|</span>
      <span>{site.title}</span>
      <span className="footer__rule" aria-hidden="true" />
      <span className="footer__copy">© {new Date().getFullYear()}</span>
    </footer>
  )
}
