import Link from "next/link";

const links = [
  ["Overview", "/account"],
  ["My Profile", "/account/profile"],
  ["My Bookings", "/account/bookings"],
  ["Saved Travellers", "/account/travellers"],
  ["Recent Searches", "/account/searches"],
  ["Account Settings", "/account/settings"],
] as const;

export function AccountNav({ active }: { active: string }) {
  return <nav className="account-nav" aria-label="Account navigation">{links.map(([label, href]) => <Link key={href} href={href} aria-current={active === href ? "page" : undefined}>{label}</Link>)}<form action="/auth/signout" method="post"><button className="otp-text-button" type="submit">Log out</button></form></nav>;
}
