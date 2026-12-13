import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const HomeCTA = () => {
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
    <section className="py-20 lg:py-28 bg-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 max-w-6xl mx-auto items-center">
        <h2 className="text-3xl lg:text-5xl font-semibold text-card leading-tight">
          {t('homeCTA.title1')}{' '}
          <span className="text-primary">{t('homeCTA.title2')}</span>?
        </h2>
        <div>
        <p className="text-lg text-card/80 mb-8 leading-relaxed">
          {t('homeCTA.description')}
        </p>
        <a href="/contacto#demo-form" onClick={handleDemoClick}>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6 rounded-md transition-all duration-300">
            {t('homeCTA.cta')}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </a>
        </div>
        </div>
      </div>
    </section>
  );
};

export default HomeCTA;
