import { Button } from '@/components/ui/button';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import mexicoImage from '@/assets/carousel-mexico.jpg';

const Hero = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const handleDemoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname === '/contacto') {
      document.getElementById('demo-form')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/contacto#demo-form');
    }
  };

  return (
    <section className="page-hero relative pb-12 lg:pb-16 overflow-hidden bg-foreground">
      <img src={mexicoImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/75 to-foreground/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/95 via-transparent to-foreground/20" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="page-hero-label">
            <span className="inline-block text-xs md:text-sm font-semibold tracking-widest uppercase text-primary border border-primary/40 bg-foreground/20 backdrop-blur-sm px-6 py-2.5 rounded-full hover:border-primary/60 transition-all duration-300 cursor-default">
              {t('hero.slogan')}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-semibold text-card leading-tight max-w-4xl">
            {t('hero.title1')}{' '}
            <span className="text-primary">{t('hero.title2')}</span>
          </h1>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 pt-4 lg:pt-12 items-end">
          <div className="flex flex-col sm:flex-row gap-3 lg:order-1 order-2">
            <a href="/contacto#demo-form" onClick={handleDemoClick}>
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6 rounded-md w-full sm:w-auto">
                {t('hero.ctaPrimary')}<ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <Link to="/soluciones">
              <Button variant="outline" size="lg" className="text-base px-8 py-6 rounded-md border-card/40 bg-transparent text-card hover:bg-card/10 hover:text-card w-full sm:w-auto">
                {t('hero.ctaSecondary')}
              </Button>
            </Link>
          </div>
          <p className="text-base md:text-lg leading-relaxed text-card/90 lg:order-2 order-1 max-w-xl">
            {t('hero.body')}
          </p>

          </div>

          <div className="grid grid-cols-3 gap-4 pt-8 lg:pt-10 border-t border-card/25">
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-primary">{t('hero.stat1Value')}</div>
              <div className="text-xs sm:text-sm text-card/80 mt-1">{t('hero.stat1Label')}</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-primary">{t('hero.stat2Value')}</div>
              <div className="text-xs sm:text-sm text-card/80 mt-1">{t('hero.stat2Label')}</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-primary">{t('hero.stat3Value')}</div>
              <div className="text-xs sm:text-sm text-card/80 mt-1">{t('hero.stat3Label')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
