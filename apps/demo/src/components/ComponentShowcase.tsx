import React from 'react';
import { Card, CardHeader, CardBody, CardFooter } from './Card';
import {
  Divider,
  BoxIcon,
  MessageSquareIcon,
  CheckCircle2Icon,
  ZapIcon,
  ArrowRightIcon,
  LayoutIcon,
} from "@tatians-react-ui-lib/ui";
import { Image } from './Image';
import { Link } from './Link';
import { Button } from "@tatians-react-ui-lib/ui";
import { useNavigate } from 'react-router-dom';
import { executeCtaNavigation } from './ctaNavigation';
import img_card from '../assets/layers.jpg';

export const ComponentShowcase = () => {
  const navigate = useNavigate();

  return (
    <section id="components" aria-labelledby="landing-components-title" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 id="landing-components-title" className="text-4xl font-display font-bold mb-4">Crafted Components</h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            A comprehensive suite of high-quality React components ready for enterprise use.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Button Showcase */}
          <div className="p-8 bg-neutral-50 rounded-3xl border border-neutral-200">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <BoxIcon size={18} /> Buttons
            </h3>
            <div className="flex flex-wrap gap-3">
              <Button size="sm">Primary</Button>
              <Button color="secondary" size="sm">Secondary</Button>
              <Button color="success" size="sm">Success</Button>
              <Button color="success" appearance="transparent" size="sm">Ghost</Button>
            </div>
          </div>

          {/* Card Showcase */}
          <div className="p-8 bg-neutral-50 rounded-3xl border border-neutral-200">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <LayoutIcon size={16} aria-hidden="true" /> Cards
            </h3>
            <Card className="max-w-full shadow-sm">
              <Image
                src={img_card}
                alt="Preview of a product dashboard card"
                width="100%"
                height={180}
                radius="lg"
              />
              <CardHeader className="flex gap-3">
                <div className="flex flex-col">
                  <p className="text-sm font-bold">Tatians UI</p>
                  <p className="text-xs text-neutral-500">tatians.com</p>
                </div>
              </CardHeader>
              <Divider />
              <CardBody className="py-4">
                <p className="text-sm text-neutral-600">Make beautiful websites regardless of your design experience.</p>
              </CardBody>
              <Divider />
              <CardFooter className="py-3">
                <Link isExternal showAnchorIcon href="https://github.com/" className="text-xs">
                  Visit source code on GitHub.
                </Link>
              </CardFooter>
            </Card>
          </div>

          {/* Feedback Showcase */}
          <div className="p-8 bg-neutral-50 rounded-3xl border border-neutral-200">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <MessageSquareIcon size={18} /> Feedback
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-success-50 border border-success-100 rounded-xl flex items-center gap-3">
                <CheckCircle2Icon size={16} className="text-success-500" />
                <span className="text-xs font-medium text-success-800">Changes saved successfully</span>
              </div>
              <div className="p-3 bg-warning-50 border border-warning-100 rounded-xl flex items-center gap-3">
                <ZapIcon size={16} className="text-warning-500" />
                <span className="text-xs font-medium text-warning-800">Low storage warning</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <Button
            appearance="transparent"
            className="mx-auto gap-2"
            onClick={() => executeCtaNavigation('view-components', navigate)}
            aria-label="View components showcase"
          >
            Explore all 50+ components <ArrowRightIcon size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
};
