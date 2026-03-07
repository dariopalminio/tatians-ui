import { Button } from "@tatians-react-ui-lib/ui";

export const CTASection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="p-12 md:p-20 bg-neutral-900 rounded-[3rem] text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to build better?</h2>
            <p className="text-neutral-400 text-lg mb-10 max-w-lg mx-auto">
              Join thousands of developers building enterprise applications with Tatians.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button color="primary" size="lg">
                Get Started Now
              </Button>
              <Button color="primary" size="lg">
                Read the Docs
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
