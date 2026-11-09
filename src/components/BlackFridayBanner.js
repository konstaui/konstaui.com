const products = [
  { title: 'UI Initiative', href: 'https://uiinitiative.com' },
  { title: 'Swiper Studio', href: 'https://studio.swiperjs.com' },
  { title: 'PaneFlow', href: 'https://paneflow.com' },
  { title: 't0ggles', href: 'https://t0ggles.com' },
  { title: 'Start Page HQ', href: 'https://startpagehq.com' },
];

export default function BlackFridayBanner({ className = '' } = {}) {
  return (
    <div
      className={`dark text-on-surface dark:border-dark-light bg-dark flex min-h-[64px] items-center justify-center border-b border-black/10 text-sm text-white ${className}`}
    >
      <div className="mx-auto max-w-[90rem] px-4 py-2 text-center">
        🔥 Black Friday: 50% OFF until November 30 on{' '}
        {products.map(({ title, href }, index) => (
          <span key={href}>
            {index > 0 && (index === products.length - 1 ? ' and ' : ', ')}
            <a
              className="!text-[inherit] !underline hover:!no-underline"
              href={href}
              target="_blank"
            >
              {title}
            </a>
          </span>
        ))}{' '}
        🔥
      </div>
    </div>
  );
}
