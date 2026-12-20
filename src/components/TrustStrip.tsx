import { Headphones, PackageCheck, ShieldCheck, Truck } from 'lucide-react';

const SERVICE_HIGHLIGHTS = [
  {
    icon: Truck,
    title: 'Convenient Delivery',
    description: 'Clear fulfillment options tailored to your local delivery area.',
  },
  {
    icon: PackageCheck,
    title: 'Easy Order Support',
    description: 'Simple quantity updates and transparent cart review before ordering.',
  },
  {
    icon: ShieldCheck,
    title: 'Direct Order Confirmation',
    description: 'Confirm quantities, pricing, and delivery directly with our team.',
  },
  {
    icon: Headphones,
    title: '3 WhatsApp Support Lines',
    description: 'Quick response for households, retailers, and wholesale orders.',
  },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Service highlights"
      className="border-t border-b border-[#064B32]/10 bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {SERVICE_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex items-start gap-4 ${
                  idx > 0 ? 'lg:border-l lg:border-[#064B32]/10 lg:pl-7' : ''
                } ${idx < SERVICE_HIGHLIGHTS.length - 1 ? 'lg:pr-6' : ''}`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF1DF] text-[#064B32]">
                  <Icon className="h-[20px] w-[20px]" strokeWidth={1.65} />
                </span>
                <div>
                  <h3 className="font-sans text-[15px] font-semibold text-[#064B32]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-[1.55] text-[#24392E]/78">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
