const paths = {
  shield: <><path d="M12 3 4.8 6v5.4c0 4.5 3.5 7.9 7.2 9.6 3.7-1.7 7.2-5.1 7.2-9.6V6L12 3Z"/><path d="m9 11.8 2.1 2.1 4-4.3"/></>,
  book: <><path d="M12 6.5C9.4 4.8 6 4.4 3.5 5v13.2c3-.6 5.9 0 8.5 1.6 2.6-1.6 5.5-2.2 8.5-1.6V5c-2.5-.6-5.9-.2-8.5 1.5Z"/><path d="M12 6.5v13"/></>,
  headphones: <><path d="M4.5 14v-2.6a7.5 7.5 0 0 1 15 0v2.7M19.5 16.7c0 2.6-2.2 4.1-5.1 4.1"/><rect x="3.5" y="11.8" width="4" height="6.5" rx="1.8"/><rect x="16.5" y="11.8" width="4" height="6.5" rx="1.8"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  mail: <><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  copy: <><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></>,
  check: <path d="m4 12 5 5L20 6"/>,
};
export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
