export function ArrowIcon({ direction = "right", size = 14 }: { direction?: "right" | "up-right" | "down"; size?: number }) {
  const path = direction === "up-right" ? "M4 16 16 4M6 4h10v10" : direction === "down" ? "M12 4v16m-7-7 7 7 7-7" : "M4 12h16m-7-7 7 7-7 7";
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>;
}

export function SwapIcon({ size = 16 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h15m-4-4 4 4-4 4M20 17H5m4 4-4-4 4-4"/></svg>;
}
