import React from 'react';
import { DiscordIcon, GithubIcon, TwitterIcon } from '@tatians-react-ui-lib/ui';
import type { FooterColumn, SocialLinkItem } from '../constants';

export interface FooterData {
  brand: {
    logo: string;
    name: string;
    description: string;
  };
  columns: FooterColumn[];
  socialLinks: SocialLinkItem[];
  copyright: string;
}

interface FooterContentProps {
  data: FooterData;
}

const socialIconMap = {
  GitHub: GithubIcon,
  Twitter: TwitterIcon,
  Discord: DiscordIcon,
} as const;

export function FooterContent({ data }: FooterContentProps) {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img 
              src={data.brand.logo} 
              alt={`${data.brand.name} Logo`} 
              className="w-8 h-8 rounded-full object-cover border border-neutral-200 shadow-sm"
            />
            <span className="font-display font-bold text-lg tracking-tight">{data.brand.name}</span>
          </div>
          <p className="text-neutral-500 text-sm leading-relaxed max-w-lg">
            {data.brand.description}
          </p>

          <div className="mt-6 flex items-center gap-3" aria-label="Social links">
            {data.socialLinks.map((social) => {
              const Icon = socialIconMap[social.label as keyof typeof socialIconMap] ?? GithubIcon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2 rounded-full bg-neutral-50 border border-neutral-200 hover:border-brand-500 transition-colors"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>

        {data.columns.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-bold mb-4">{column.title}</h3>
            <ul className="space-y-2" aria-label={`${column.title} links`}>
              {column.items.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="text-neutral-500 text-sm hover:text-brand-600 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="text-neutral-400 text-xs font-medium pt-4 border-t border-neutral-100 mt-8">
          {data.copyright}
      </div>
      </div>
  );
}
