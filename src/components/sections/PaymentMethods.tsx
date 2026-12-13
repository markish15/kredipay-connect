import PaymentMethodLogo from '@/components/PaymentMethodLogo';
import { useTranslation } from 'react-i18next';

const PaymentMethods = () => {
  const { t } = useTranslation();
  const methods = [
    'Pix', 'SPEI', 'OXXO', 'Boleto', 'Pago Fácil', '7-Eleven', 'Servipag', 'Circle K',
  ];

  return (
    <section className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-20 max-w-6xl mx-auto mb-14">
          <h2 className="text-3xl lg:text-5xl font-semibold text-foreground mb-6">
            {t('paymentMethods.title1')} <span className="text-secondary">{t('paymentMethods.title2')}</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            {t('paymentMethods.description')}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-3xl mx-auto">
          {methods.map((method) => {
            const isSquare = ['Pago Fácil', '7-Eleven', 'Khipu', 'Banco Azteca'].includes(method);
            return (
              <div
                key={method}
                className="bg-card rounded-md border border-border hover:border-primary transition-all duration-300 w-[140px] h-[80px] flex items-center justify-center p-3"
              >
                <PaymentMethodLogo 
                  method={method} 
                  className={isSquare ? "max-h-14 max-w-[60px] object-contain" : "max-h-10 max-w-[110px] object-contain"} 
                />
              </div>
            );
          })}
        </div>

        <p className="text-center text-muted-foreground mt-10 text-sm">
          {t('paymentMethods.more')}
        </p>
      </div>
    </section>
  );
};

export default PaymentMethods;
