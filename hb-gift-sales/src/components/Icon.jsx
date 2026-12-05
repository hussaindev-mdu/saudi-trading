const iconPaths = {
  pen: ['M14 4l6 6', 'M4 20l4.5-1 11-11a2.1 2.1 0 0 0-3-3l-11 11L4 20z', 'M12 6l6 6'],
  book: ['M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z', 'M4 16.5A2.5 2.5 0 0 1 6.5 14H20', 'M8 7h8'],
  cup: ['M5 8h12v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z', 'M17 10h1a3 3 0 0 1 0 6h-1', 'M8 3v2', 'M12 3v2', 'M16 3v2'],
  spark: ['M12 3l1.5 6.5L20 12l-6.5 1.5L12 20l-1.5-6.5L4 12l6.5-2.5z', 'M19 3v4', 'M17 5h4'],
  bag: ['M4 8h16l-1.5 12h-13z', 'M8 8V6a4 4 0 0 1 8 0v2', 'M9 12v.01', 'M15 12v.01'],
  shirt: ['M8 4l4 2 4-2 5 4-3 4-2-1v9H8v-9l-2 1-3-4z', 'M9 4a3 3 0 0 0 6 0'],
  gift: ['M3 10h18v11H3z', 'M2 6h20v4H2z', 'M12 6v15', 'M12 6H8.5a2.5 2.5 0 1 1 2.5-2.5z', 'M12 6h3.5a2.5 2.5 0 1 0-2.5-2.5z'],
  flag: ['M5 21V4', 'M5 4c5-4 9 4 14 0v10c-5 4-9-4-14 0'],
  trophy: ['M8 21h8', 'M12 17v4', 'M7 4h10v5a5 5 0 0 1-10 0z', 'M7 6H4v2a4 4 0 0 0 4 4', 'M17 6h3v2a4 4 0 0 1-4 4'],
  tag: ['M20 13l-7 7-10-10V3h7z', 'M7.5 7.5h.01'],
  desk: ['M3 4h18v12H3z', 'M8 20h8', 'M12 16v4', 'M7 8h4', 'M7 11h10'],
  umbrella: ['M3 12a9 9 0 0 1 18 0z', 'M12 3v9', 'M12 12v7a2 2 0 0 0 4 0'],
  layers: ['M12 3L3 8l9 5 9-5z', 'M3 12l9 5 9-5', 'M3 16l9 5 9-5'],
  box: ['M3 7l9-4 9 4v10l-9 4-9-4z', 'M3 7l9 4 9-4', 'M12 11v10', 'M7.5 5l9 4'],
  pin: ['M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z', 'M12 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'],
  arrow: ['M5 12h14', 'M13 6l6 6-6 6'],
  mail: ['M4 5h16v14H4z', 'M4 7l8 6 8-6'],
  check: ['M5 12l4 4L19 6'],
  menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  globe: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M2 12h20', 'M12 2a15 15 0 0 1 0 20', 'M12 2a15 15 0 0 0 0 20'],
  copy: ['M8 8h12v13H8z', 'M4 16V3h12'],
  pause: ['M8 5v14', 'M16 5v14'],
  phone: ['M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z'],
  chat: ['M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12z', 'M9 11h.01', 'M12 11h.01', 'M15 11h.01'],
  play: ['M7 4.5v15l12.5-7.5z'],
  plus: ['M12 5v14', 'M5 12h14'],
  sun: ['M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M12 2v2', 'M12 20v2', 'M4.9 4.9l1.4 1.4', 'M17.7 17.7l1.4 1.4', 'M2 12h2', 'M20 12h2', 'M4.9 19.1l1.4-1.4', 'M17.7 6.3l1.4-1.4'],
  printer: ['M6 9V3h12v6', 'M6 18H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-2', 'M6 14h12v7H6z'],
  whatsapp: ['M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.5-4.3A8.5 8.5 0 1 1 20.5 11.6z', 'M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9c-1-.4-2.4-1.8-2.8-2.8l.9-1-1-2z'],
}

export default function Icon({ name, size = 22, className = '', ...props }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      {...props}
    >
      {(iconPaths[name] || iconPaths.spark).map((path) => (
        <path d={path} key={path} />
      ))}
    </svg>
  )
}
