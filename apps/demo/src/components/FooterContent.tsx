import React from 'react';

export interface FooterData {
  brand: {
    logo: string;
    name: string;
    description: string;
  };
  copyright: string;
}

interface FooterContentProps {
  data: FooterData;
}

export const FooterContent: React.FC<FooterContentProps> = ({ data }) => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col items-center text-center gap-6">
        <div className="flex flex-col items-center">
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
        </div>
        
        <div className="text-neutral-400 text-xs font-medium pt-4 border-t border-neutral-100 w-full max-w-xs">
          {data.copyright}
        </div>
      </div>
    </div>
  );
};
