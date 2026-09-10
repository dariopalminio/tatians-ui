import { Button } from "@tatians-react-ui-lib/ui";
import { useNavigate } from 'react-router-dom';
import { executeCtaNavigation } from './ctaNavigation';

export const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section id="cta" aria-labelledby="landing-cta-title" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="p-12 md:p-20 bg-neutral-900 rounded-[3rem] text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 id="landing-cta-title" className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to build better?</h2>
            <p className="text-neutral-400 text-lg mb-10 max-w-lg mx-auto">
              Join thousands of developers building enterprise applications with Tatians.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                color="primary"
                size="lg"
                testId="landing-cta-get-started-now"
                onClick={() => executeCtaNavigation('get-started-now', navigate)}
              >
                Get Started Now
              </Button>
              <Button
                color="secondary"
                size="lg"
                testId="landing-cta-read-documentation"
                onClick={() => executeCtaNavigation('read-documentation', navigate)}
              >
                Read Documentation
              </Button>
            </div>
          </div>
          
          {/* Decorative background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 blur-[100px]" />
        </div>
      </div>
    </section>
  );
};
