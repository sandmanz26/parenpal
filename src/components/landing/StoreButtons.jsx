function AppleLogo(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.365 1.43c0 1.14-.42 2.2-1.13 2.98-.78.86-2.05 1.52-3.08 1.44-.13-1.1.43-2.28 1.1-3.01.76-.84 2.1-1.46 3.11-1.41zM20.5 17.1c-.5 1.16-.74 1.67-1.39 2.69-.9 1.42-2.17 3.19-3.74 3.2-1.4.02-1.76-.92-3.66-.91-1.9.01-2.3.93-3.7.91-1.57-.02-2.77-1.62-3.67-3.04-2.52-3.96-2.78-8.6-1.23-11.07.9-1.42 2.32-2.25 3.66-2.25 1.36 0 2.22.92 3.35.92 1.1 0 1.76-.92 3.34-.92 1.19 0 2.46.65 3.36 1.77-2.95 1.62-2.47 5.84.4 6.7z" />
    </svg>
  )
}

function GooglePlayLogo(props) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="M3.6 2.2c-.3.2-.5.6-.5 1.1v17.4c0 .5.2.9.5 1.1l9.3-9.8L3.6 2.2z" fill="#34A853" />
      <path d="M16.5 8.6 12.9 12l3.6 3.4 4.1-2.3c.7-.4.7-1.4 0-1.8l-4.1-2.7z" fill="#FBBC04" />
      <path d="M3.6 2.2 12.9 12l3.6-3.4L5.6 1.3c-.7-.4-1.5-.4-2 .9z" fill="#EA4335" />
      <path d="m3.6 21.8 12.9-6.4L12.9 12l-9.3 9.8z" fill="#4285F4" />
    </svg>
  )
}

function StoreButton({ logo: Logo, top, bottom, dark }) {
  return (
    <a
      href="#"
      className={[
        'group inline-flex items-center gap-3 rounded-xl px-4 py-2.5 transition-transform hover:-translate-y-0.5',
        dark
          ? 'bg-ink text-white ring-1 ring-white/10 hover:bg-ink/90'
          : 'bg-white text-ink ring-1 ring-lavender-200 hover:shadow-md',
      ].join(' ')}
    >
      <Logo className="h-6 w-6 shrink-0" />
      <span className="text-left leading-tight">
        <span className="block text-[10px] opacity-70">{top}</span>
        <span className="-mt-0.5 block text-sm font-bold">{bottom}</span>
      </span>
    </a>
  )
}

/* Row of App Store + Google Play badges. `dark` for light backgrounds. */
export default function StoreButtons({ dark = true, className = '' }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <StoreButton logo={AppleLogo} top="Download on the" bottom="App Store" dark={dark} />
      <StoreButton logo={GooglePlayLogo} top="GET IT ON" bottom="Google Play" dark={dark} />
    </div>
  )
}
