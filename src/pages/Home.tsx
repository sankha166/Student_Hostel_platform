import { useMemo, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BedDouble,
  Building2,
  Check,
  ChevronRight,
  Heart,
  House,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  UsersRound,
  Wifi,
  Zap,
} from 'lucide-react'

const properties = [
  {
    id: 1,
    name: 'Cozy PG Near College',
    city: 'Kolkata',
    area: 'Jadavpur, WB',
    rent: '₹5,000',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=85',
    facilities: ['WiFi', 'AC', 'Food'],
    owner: 'Rajesh Kumar',
    rating: '4.5',
    reviews: 120,
    type: 'Shared room',
  },
  {
    id: 2,
    name: 'Modern Hostel with Gym',
    city: 'Bangalore',
    area: 'Indiranagar, KA',
    rent: '₹6,000',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=85',
    facilities: ['Gym', 'WiFi', 'AC'],
    owner: 'Priya Singh',
    rating: '4.8',
    reviews: 98,
    type: 'Private room',
  },
  {
    id: 3,
    name: 'Premium Shared Accommodation',
    city: 'Delhi',
    area: 'Delhi University, DL',
    rent: '₹7,000',
    image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&w=1000&q=85',
    facilities: ['WiFi', 'AC', 'Food'],
    owner: 'Vikram Patel',
    rating: '4.6',
    reviews: 75,
    type: 'Shared room',
  },
  {
    id: 4,
    name: 'Bright Budget Student Stay',
    city: 'Pune',
    area: 'Hinjewadi, MH',
    rent: '₹4,000',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
    facilities: ['WiFi', 'Food'],
    owner: 'Amit Desai',
    rating: '4.3',
    reviews: 64,
    type: 'Shared room',
  },
  {
    id: 5,
    name: 'The Study House',
    city: 'Hyderabad',
    area: 'Hitech City, TS',
    rent: '₹8,000',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=85',
    facilities: ['WiFi', 'AC', 'Study room'],
    owner: 'Neha Reddy',
    rating: '4.9',
    reviews: 86,
    type: 'Private room',
  },
  {
    id: 6,
    name: 'A Calm Corner in Salt Lake',
    city: 'Kolkata',
    area: 'Salt Lake, WB',
    rent: '₹4,500',
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=85',
    facilities: ['WiFi', 'AC'],
    owner: 'Rohan Chatterjee',
    rating: '4.4',
    reviews: 52,
    type: 'Shared room',
  },
]

const cities = [
  { name: 'All cities', icon: Sparkles },
  { name: 'Kolkata', icon: Building2 },
  { name: 'Delhi', icon: Building2 },
  { name: 'Mumbai', icon: Building2 },
  { name: 'Bangalore', icon: Building2 },
  { name: 'Pune', icon: Building2 },
  { name: 'Hyderabad', icon: Building2 },
]

const perks = [
  { icon: Sparkles, title: 'Thoughtful matches', text: 'Find a place that fits your routine, budget, and campus.' },
  { icon: ShieldCheck, title: 'Verified listings', text: 'Clear details help you compare with confidence.' },
  { icon: Zap, title: 'Direct connections', text: 'Talk to property owners without a broker in between.' },
  { icon: House, title: 'Made for students', text: 'Study-friendly homes, close to the places you go.' },
]

const steps = [
  { number: '01', icon: Search, title: 'Discover', text: 'Search homes by city, campus, and monthly budget.' },
  { number: '02', icon: BedDouble, title: 'Connect & visit', text: 'Compare the details and arrange a visit with the owner.' },
  { number: '03', icon: House, title: 'Move in', text: 'Choose your place and start your next chapter.' },
]

export default function Home() {
  const [searchCity, setSearchCity] = useState('')
  const [searchText, setSearchText] = useState('')
  const [activeCity, setActiveCity] = useState('All cities')
  const [showAll, setShowAll] = useState(false)
  const [favorites, setFavorites] = useState<number[]>([])

  const filteredProperties = useMemo(() => {
    const query = `${searchCity} ${searchText}`.trim().toLowerCase()
    return properties.filter((property) => {
      const matchesCity = activeCity === 'All cities' || property.city === activeCity
      const matchesQuery = !query || [property.name, property.city, property.area, property.type].some((value) => value.toLowerCase().includes(query))
      return matchesCity && matchesQuery
    })
  }, [activeCity, searchCity, searchText])

  const visibleProperties = showAll ? filteredProperties : filteredProperties.slice(0, 3)

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    document.getElementById('homes')?.scrollIntoView({ behavior: 'smooth' })
  }

  const toggleFavorite = (id: number) => {
    setFavorites((current) => current.includes(id) ? current.filter((favorite) => favorite !== id) : [...current, id])
  }

  return (
    <main>
      <section className="hero-section relative overflow-hidden" id="home">
        <div className="hero-glow" aria-hidden="true" />
        <img
          className="hero-photo"
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1800&q=90"
          alt="Modern apartment building with balconies and landscaped grounds"
        />
        <div className="hero-photo-wash" aria-hidden="true" />
        <div className="hero-inner relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:py-16">
          <div className="hero-copy animate-rise-in max-w-2xl">
            <div className="eyebrow-pill mb-5"><Sparkles size={14} /> A better way to find your place</div>
            <h1 className="max-w-xl text-[2.65rem] font-extrabold leading-[1.04] text-foreground sm:text-5xl lg:text-[3.65rem]">
              Find your perfect student home <span className="hero-highlight">— closer to campus.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
              Discover student-friendly hostels and stays, connect directly with owners, and make your move with confidence.
            </p>
            <form className="hero-search mt-7 flex flex-col gap-2 rounded-2xl bg-card p-2 shadow-xl shadow-violet-950/10 sm:flex-row sm:items-center" onSubmit={submitSearch}>
              <label className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2.5 sm:border-r sm:border-border">
                <MapPin size={18} className="shrink-0 text-primary" />
                <span className="sr-only">City or campus</span>
                <input
                  value={searchCity}
                  onChange={(event) => setSearchCity(event.target.value)}
                  placeholder="City or campus"
                  className="w-full min-w-0 border-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-0"
                />
              </label>
              <label className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2.5">
                <Search size={18} className="shrink-0 text-primary" />
                <span className="sr-only">Search hostels</span>
                <input
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                  placeholder="Search homes or areas"
                  className="w-full min-w-0 border-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-0"
                />
              </label>
              <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground transition duration-200 hover:scale-[1.02] hover:shadow-lg active:scale-[.98]">
                Search <ArrowRight size={16} />
              </button>
            </form>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-secondary-foreground sm:text-sm">
              <span className="inline-flex items-center gap-2"><UsersRound size={15} className="text-primary" /> Student-first stays</span>
              <span className="inline-flex items-center gap-2"><BadgeCheck size={15} className="text-primary" /> Owner-direct listings</span>
              <span className="inline-flex items-center gap-2"><Zap size={15} className="text-primary" /> Easier move-in</span>
            </div>
          </div>

          <div className="hero-photo-caption hidden lg:block">
            <div className="match-card">
              <span className="match-icon"><Sparkles size={18} /></span>
              <div><strong>A place that feels right</strong><span>Explore stays near your next chapter</span></div>
            </div>
          </div>
        </div>
        <div className="hero-bottom-wave" aria-hidden="true" />
      </section>

      <section id="homes" className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 lg:px-10 lg:pb-20 lg:pt-14">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-kicker">A good place to begin</span>
            <h2 className="mt-2 text-3xl font-extrabold text-foreground sm:text-4xl">Available <span className="text-primary">accommodations</span></h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">Browse handpicked stays near the places that matter.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowAll((current) => !current)}
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-primary/30 bg-card px-5 text-sm font-bold text-primary transition hover:bg-accent active:scale-[.98] sm:self-auto"
          >
            {showAll ? 'Show featured' : 'View all homes'} <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="city-filter mb-7 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter homes by city">
          {cities.map(({ name, icon: CityIcon }) => (
            <button
              type="button"
              key={name}
              aria-pressed={activeCity === name}
              onClick={() => setActiveCity(name)}
              className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition duration-200 ${activeCity === name ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20' : 'border border-border bg-card text-secondary-foreground hover:border-primary/40 hover:bg-accent'}`}
            >
              <CityIcon size={15} />{name}
            </button>
          ))}
        </div>

        {visibleProperties.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleProperties.map((property) => (
              <article key={property.id} className="property-card group overflow-hidden rounded-[1.35rem] border border-violet-100/80 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-950/10">
                <div className="property-image-wrap relative h-52 overflow-hidden sm:h-56">
                  <img src={property.image} alt={`${property.name} student accommodation`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
                  <span className="absolute left-4 top-4 rounded-full bg-card/95 px-3 py-1.5 text-[11px] font-bold text-foreground shadow-sm">{property.type}</span>
                  <button
                    type="button"
                    aria-label={`${favorites.includes(property.id) ? 'Remove' : 'Save'} ${property.name}`}
                    aria-pressed={favorites.includes(property.id)}
                    onClick={() => toggleFavorite(property.id)}
                    className={`absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-card/95 transition hover:scale-105 active:scale-95 ${favorites.includes(property.id) ? 'text-primary' : 'text-slate-500'}`}
                  >
                    <Heart size={17} fill={favorites.includes(property.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <div className="p-5">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                    <Star size={14} className="fill-amber-400 text-amber-400" />
                    <span className="text-foreground">{property.rating}</span><span>({property.reviews} reviews)</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-foreground">{property.name}</h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin size={14} className="text-primary" />{property.area}</p>
                  <div className="mt-4 flex items-end justify-between border-t border-border/70 pt-4">
                    <div><p className="text-[11px] font-semibold uppercase tracking-[.12em] text-muted-foreground">Starting from</p><p className="mt-0.5 text-xl font-extrabold text-primary">{property.rent}<span className="text-xs font-medium text-muted-foreground"> / month</span></p></div>
                    <a href="#how-it-works" className="inline-flex min-h-10 items-center gap-1 rounded-full bg-accent px-4 text-xs font-bold text-accent-foreground transition hover:bg-primary hover:text-primary-foreground">View details <ChevronRight size={15} /></a>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {property.facilities.map((facility) => <span key={facility} className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold text-secondary-foreground">{facility === 'WiFi' && <Wifi size={11} className="mr-1 inline" />}{facility}</span>)}
                  </div>
                  <div className="mt-4 flex items-center gap-2 border-t border-border/60 pt-3 text-xs font-medium text-muted-foreground"><span className="owner-avatar"><UsersRound size={14} /></span>Listed by {property.owner}</div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-primary/30 bg-secondary/50 px-6 py-14 text-center">
            <Search size={26} className="mx-auto text-primary" />
            <h3 className="mt-4 text-lg font-bold text-foreground">No homes found just yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">Try another city or search term to see more stays.</p>
            <button type="button" onClick={() => { setSearchCity(''); setSearchText(''); setActiveCity('All cities') }} className="mt-4 text-sm font-bold text-primary underline underline-offset-4">Clear search</button>
          </div>
        )}
      </section>

      <section className="why-section relative overflow-hidden px-5 py-12 sm:px-8 lg:px-10 lg:py-16" id="why-campusnest">
        <div className="why-decoration" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div className="max-w-md">
            <span className="section-kicker">Why students choose us</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">Your smart choice for <span className="text-primary">student living.</span></h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">A simpler search, clearer details, and a direct line to the people who know the place best.</p>
            <a href="#homes" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 transition hover:scale-[1.02] active:scale-[.98]">Explore stays <ArrowRight size={16} /></a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {perks.map(({ icon: PerkIcon, title, text }) => (
              <div key={title} className="perk-tile rounded-2xl border border-white/80 bg-card/80 p-5 shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-md">
                <span className="perk-icon"><PerkIcon size={19} /></span>
                <h3 className="mt-4 text-base font-extrabold text-foreground">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto mb-10 max-w-xl text-center">
          <span className="section-kicker">Simple process</span>
          <h2 className="mt-2 text-3xl font-extrabold text-foreground sm:text-4xl">How it <span className="text-primary">works</span></h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">A few thoughtful steps from first search to first night in your new place.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map(({ number, icon: StepIcon, title, text }, index) => (
            <div key={number} className="process-step relative rounded-3xl border border-border/70 bg-card p-6 text-center shadow-sm">
              <span className="step-number">{number}</span>
              <span className="process-icon"><StepIcon size={22} /></span>
              <h3 className="mt-4 text-lg font-extrabold text-foreground">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted-foreground">{text}</p>
              {index < steps.length - 1 && <ArrowRight className="step-connector hidden md:block" size={20} aria-hidden="true" />}
            </div>
          ))}
        </div>
      </section>

      <section className="move-banner mx-auto my-2 grid max-w-7xl overflow-hidden rounded-[2rem] px-6 py-8 sm:mx-8 sm:px-10 lg:my-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-14 lg:py-11" id="list-your-home">
        <div className="relative z-10 max-w-2xl">
          <span className="banner-label">For students & property owners</span>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">A better move starts with <span className="text-primary">a good connection.</span></h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">Students can explore stays. Owners can meet their next great tenants. Find the right next step for you.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#homes" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:scale-[1.02] active:scale-[.98]">Find a home <ArrowRight size={16} /></a>
            <a href="mailto:hello@campusnest.example?subject=List%20a%20student%20home" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/35 bg-card/70 px-5 text-sm font-bold text-primary transition hover:bg-card active:scale-[.98]">List your place <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="banner-illustration hidden lg:grid" aria-hidden="true"><Building2 size={72} strokeWidth={1.2} /><span><Check size={16} /></span></div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="safety-panel grid gap-8 rounded-[2rem] p-6 sm:p-9 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:p-12">
          <div><span className="section-kicker">Before you decide</span><h2 className="mt-3 text-3xl font-extrabold text-foreground sm:text-4xl">Feel good about your <span className="text-primary">next move.</span></h2><p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">A little preparation goes a long way. Keep these essentials in mind while comparing your options.</p></div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {['Visit before paying a deposit', 'Confirm what rent includes', 'Ask about house rules and access', 'Keep agreements and receipts'].map((tip) => <li key={tip} className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card/85 p-4 text-sm font-semibold text-secondary-foreground"><span className="tip-check"><Check size={14} /></span>{tip}</li>)}
          </ul>
        </div>
      </section>

      <section className="newsletter-band mx-auto mb-0 flex max-w-7xl flex-col gap-5 rounded-t-[2rem] px-6 py-8 sm:mx-8 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
        <div className="flex items-center gap-4">
          <span className="newsletter-icon"><House size={23} /></span>
          <div><h2 className="text-lg font-extrabold text-primary-foreground sm:text-xl">Your next place is out there.</h2><p className="mt-1 text-sm text-primary-foreground/80">Explore stays and start planning your move today.</p></div>
        </div>
        <a href="#homes" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-card px-5 text-sm font-bold text-primary transition hover:scale-[1.02] active:scale-[.98]">Browse accommodations <ArrowRight size={16} /></a>
      </section>
    </main>
  )
}
