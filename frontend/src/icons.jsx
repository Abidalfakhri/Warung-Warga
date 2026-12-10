const make = (children, defaultSize = 20, strokeWidth = 2.2) =>
  function Icon({ size = defaultSize, ...props }) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
        {children}
      </svg>
    )
  }

export const MenuIcon = make(<path d="M4 7h16M4 12h16M4 17h16" />, 22)
export const CloseIcon = make(<path d="M6 6l12 12M18 6L6 18" />, 22)
export const BackIcon = make(<path d="M15 18l-6-6 6-6" />)
export const ChevronIcon = make(<path d="M6 9l6 6 6-6" />)
export const PlusIcon = make(<path d="M12 5v14M5 12h14" />)
export const MinusIcon = make(<path d="M5 12h14" />)
export const CheckIcon = make(<path d="M5 12.5l4.5 4.5L19 7.5" />)
export const PlayIcon = make(<path d="M8 5.5v13l11-6.5z" fill="currentColor" />)
export const WaIcon = make(<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z" />, 18, 2)
