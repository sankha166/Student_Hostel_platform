import { ArrowUpRight, House, Mail, MapPin } from 'lucide-react'

const footerGroups = [
  { title: 'Explore', links: [{ label: 'Browse homes', href: '#homes' }, { label: 'How it works', href: '#how-it-works' }, { label: 'Student tips', href: '#why-campusnest' }] },
  { title: 'For owners', links: [{ label: 'List your place', href: '#list-your-home' }, { label: 'Connect with students', href: 'mailto:hello@campusnest.example?subject=List%20a%20student%20home' }, { label: 'Owner support', href: 'mailto:hello@campusnest.example' }] },
  { title: 'Help & legal', links: [{ label: 'Contact us', href: 'mailto:hello@campusnest.example' }, { label: 'Privacy policy', href: 'mailto:hello@campusnest.example?subject=Privacy%20policy' }, { label: 'Terms of service', href: 'mailto:hello@campusnest.example?subject=Terms%20of%20service' }] },
]

export default function Footer() {
  return (
    <footer className="footer-surface px-5 pb-6 pt-12 sm:px-8 lg:px-10 lg:pt-14">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-white/15 pb-9 md:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <a href="#home" className="inline-flex items-center gap-2.5" aria-label="CampusNest home">
              <span className="footer-mark"><House size={20} /></span>
              <span className="footer-brand">CampusNest</span>
            </a>
            <p className="footer-description mt-4 text-sm leading-6">Find a place to settle in, focus on what matters, and feel at home near campus.</p>
            <a href="#list-your-home" className="footer-contact mt-4 inline-flex items-center gap-2 text-xs font-semibold transition"><Mail size={14} /> Owner enquiries</a>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3">
            {footerGroups.map(({ title, links }) => (
              <div key={title}>
                <h2 className="footer-heading text-xs font-extrabold uppercase tracking-[.12em]">{title}</h2>
                <ul className="mt-4 space-y-3">
                  {links.map(({ label, href }) => <li key={label}><a className="footer-link inline-flex items-center gap-1 text-xs" href={href}>{label}{href.startsWith('mailto:') && <ArrowUpRight size={11} />}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="footer-meta text-[11px]">© {new Date().getFullYear()} CampusNest. Find a place. Build your next chapter.</p>
          <a href="#homes" className="footer-contact inline-flex items-center gap-1 text-[11px] transition"><MapPin size={12} /> Made for student life <ArrowUpRight size={12} /></a>
        </div>
      </div>
    </footer>
  )
}
