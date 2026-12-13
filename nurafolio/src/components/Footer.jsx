import Icon from './Icon';
import { goTo } from '../utils/scroll';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__brand t-label-lg">
          <Icon name="sparkles" size={20} className="accent" />
          NuraFolio — The Minds Behind The Magic
        </p>
        <p className="t-body-sm muted">اتعمل بحب وشغف من خمسة عقول مصرية 🇪🇬</p>
        <a href="#hero" className="footer__top t-label-sm" onClick={goTo('hero')}>
          <Icon name="up" size={16} /> فوق
        </a>
      </div>
    </footer>
  );
}
