/** Keep the exported page visible before the client JavaScript boots. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-1 flex-col">{children}</div>;
}
