import React from 'react';

interface PaymentMethodLogoProps {
  name: string;
  className?: string;
  compact?: boolean;
}

export const PaymentMethodLogo: React.FC<PaymentMethodLogoProps> = ({
  name,
  className = '',
  compact = false,
}) => {
  const normalized = name.toLowerCase();

  if (normalized.includes('binance')) {
    return (
      <div className={`inline-flex items-center justify-center gap-2 select-none ${className}`} dir="ltr">
        <svg
          viewBox="0 0 32 32"
          className={compact ? 'w-5 h-5 shrink-0' : 'w-8 h-8 sm:w-9 sm:h-9 shrink-0'}
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 3L11.2 7.8L16 12.6L20.8 7.8L16 3Z"
            fill="#F3BA2F"
          />
          <path
            d="M7.8 11.2L3 16L7.8 20.8L12.6 16L7.8 11.2Z"
            fill="#F3BA2F"
          />
          <path
            d="M24.2 11.2L19.4 16L24.2 20.8L29 16L24.2 11.2Z"
            fill="#F3BA2F"
          />
          <path
            d="M16 19.4L11.2 24.2L16 29L20.8 24.2L16 19.4Z"
            fill="#F3BA2F"
          />
          <path
            d="M16 12.6L12.6 16L16 19.4L19.4 16L16 12.6Z"
            fill="#F3BA2F"
          />
        </svg>
        <span
          className={`font-black tracking-[0.08em] text-[#E5A910] dark:text-[#F3BA2F] ${
            compact ? 'text-xs' : 'text-base sm:text-xl'
          }`}
        >
          BINANCE
        </span>
      </div>
    );
  }

  if (normalized.includes('flouci')) {
    return (
      <div className={`inline-flex items-center justify-center gap-2.5 select-none ${className}`} dir="ltr">
        <img
          src="/assets/aistudio/image_b52060d9.png"
          alt="Flouci"
          className={
            compact
              ? 'w-6 h-6 rounded-md object-cover shrink-0'
              : 'w-10 h-10 sm:w-12 sm:h-12 rounded-xl object-cover shrink-0 shadow-sm'
          }
        />
        <span
          className={`font-black tracking-tight text-[#0F172A] dark:text-white ${
            compact ? 'text-sm' : 'text-lg sm:text-2xl'
          }`}
        >
          Flou<span className="text-[#F97316]">ci</span>
        </span>
      </div>
    );
  }

  if (normalized.includes('ooredoo')) {
    return (
      <div className={`inline-flex items-center justify-center gap-2 select-none ${className}`} dir="ltr">
        <svg
          viewBox="0 0 36 36"
          className={compact ? 'w-5 h-5 shrink-0' : 'w-8 h-8 sm:w-9 sm:h-9 shrink-0'}
          fill="none"
          aria-hidden="true"
        >
          <circle cx="18" cy="18" r="16" fill="#ED1C24" />
          <circle cx="18" cy="18" r="7.5" stroke="#FFFFFF" strokeWidth="4.5" />
        </svg>
        <span
          className={`font-black tracking-tight lowercase text-[#ED1C24] ${
            compact ? 'text-sm' : 'text-lg sm:text-2xl'
          }`}
        >
          ooredoo
        </span>
      </div>
    );
  }

  if (normalized.includes('d17')) {
    return (
      <div className={`inline-flex items-center justify-center gap-2 select-none ${className}`} dir="ltr">
        <img
          src="/assets/aistudio/image_446c5a40.png"
          alt="D17 Digipost Bank"
          className={
            compact
              ? 'h-6 w-6 rounded-md object-contain bg-white shrink-0'
              : 'h-14 sm:h-20 w-auto rounded-xl object-contain bg-white shadow-sm'
          }
        />
        {compact && (
          <span className="font-black text-sm tracking-tight text-[#003B95] dark:text-[#60A5FA]">
            D17
          </span>
        )}
      </div>
    );
  }

  if (normalized.includes('paypal')) {
    return (
      <div className={`inline-flex items-center justify-center gap-2 select-none ${className}`} dir="ltr">
        <svg
          viewBox="0 0 32 36"
          className={compact ? 'w-5 h-5 shrink-0' : 'w-7 h-8 sm:w-8 sm:h-9 shrink-0'}
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M24.6 7.4C23.8 4.4 21 3 16.8 3H8.6C7.8 3 7.1 3.6 7 4.4L3.6 26.2C3.5 26.8 4 27.4 4.6 27.4H9.8L11.1 19.2L11 19.7C11.1 18.9 11.8 18.3 12.6 18.3H15.8C22 18.3 26.8 15.8 28.2 8.6C28.3 8.2 28.3 7.8 28.3 7.5C27.4 7.4 25.9 7.4 24.6 7.4Z"
            fill="#003087"
            className="dark:fill-[#2563EB]"
          />
          <path
            d="M26.5 11.2C25.1 17.8 20.6 20.3 14.8 20.3H12.2L10.4 31.6C10.3 32.1 10.7 32.6 11.3 32.6H15.5C16.2 32.6 16.8 32.1 16.9 31.4L17 30.9L18.1 24.1L18.2 23.7C18.3 23 18.9 22.5 19.6 22.5H20.5C26 22.5 30.2 20.3 31.4 13.8C31.9 11.4 31.6 9.4 30.2 8C29.4 9.2 28.2 10.3 26.5 11.2Z"
            fill="#009CDE"
          />
        </svg>
        <span
          className={`font-black italic tracking-tight ${
            compact ? 'text-sm' : 'text-lg sm:text-2xl'
          }`}
        >
          <span className="text-[#003087] dark:text-[#60A5FA]">Pay</span>
          <span className="text-[#009CDE]">Pal</span>
        </span>
      </div>
    );
  }

  if (normalized.includes('bank') || normalized.includes('بنكي')) {
    return (
      <div className={`inline-flex items-center justify-center gap-1.5 select-none ${className}`} dir="ltr">
        <svg
          viewBox="0 0 24 24"
          className={compact ? 'w-5 h-5 shrink-0 text-red-600 dark:text-red-400' : 'w-8 h-8 shrink-0 text-red-600 dark:text-red-400'}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 21h18" />
          <path d="M3 10h18" />
          <path d="M5 6l7-3 7 3" />
          <path d="M4 10v11" />
          <path d="M20 10v11" />
          <path d="M8 14v3" />
          <path d="M12 14v3" />
          <path d="M16 14v3" />
        </svg>
        <span className={`font-black text-fg ${compact ? 'text-xs' : 'text-base sm:text-xl'}`}>
          RIB
        </span>
      </div>
    );
  }

  return (
    <span className={`font-black text-fg/70 ${compact ? 'text-xs' : 'text-base sm:text-xl'} ${className}`}>
      {name}
    </span>
  );
};
