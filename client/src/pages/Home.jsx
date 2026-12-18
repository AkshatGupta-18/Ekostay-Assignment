import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Menu,
  ChevronDown,
  Phone,
  Mail,
} from "lucide-react";

const experiences = [
  {
    title: "Comfortable Stays",
    description:
      "Relax in thoughtfully designed spaces that make every stay feel like home.",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900&q=85",
  },
  {
    title: "Beautiful Destinations",
    description:
      "Discover beautiful locations and create memories worth coming back to.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900&q=85",
  },
  {
    title: "Memorable Experiences",
    description:
      "Whether it's a quick getaway or a long holiday, make every moment count.",
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=900&q=85",
  },
];

const inputStyle =
  "w-full rounded-xl border border-stone-200 bg-white/90 px-4 py-3.5 text-sm text-stone-800 shadow-sm outline-none transition-all duration-200 placeholder:text-stone-400 hover:border-amber-300 focus:border-amber-700 focus:ring-4 focus:ring-amber-700/10";

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || "Could not submit your enquiry.");
      }

      setForm({
        name: "",
        email: "",
        phone: "",
        checkIn: "",
        checkOut: "",
        guests: "2",
        message: "",
      });

      setShowSuccess(true);
    } catch (err) {
      alert(err.message || "Something went wrong. Please try again.");
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800 antialiased selection:bg-amber-200 selection:text-stone-900">
      {/* NAVBAR */}
      <nav className="absolute left-0 top-0 z-50 w-full border-b border-white/15 bg-black/10 text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a
            href="#home"
            className="text-2xl font-bold tracking-[0.25em] transition hover:text-amber-200"
          >
            EKOSTAY
          </a>

          <div className="hidden items-center gap-10 text-sm font-medium md:flex">
            <a href="#home" className="relative py-1 transition hover:text-amber-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-amber-300 after:transition after:duration-300 hover:after:scale-x-100">
              Home
            </a>
            <a href="#about" className="relative py-1 transition hover:text-amber-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-amber-300 after:transition after:duration-300 hover:after:scale-x-100">
              About
            </a>
            <a href="#experiences" className="relative py-1 transition hover:text-amber-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-amber-300 after:transition after:duration-300 hover:after:scale-x-100">
              Experiences
            </a>
            <a href="#contact" className="relative py-1 transition hover:text-amber-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-amber-300 after:transition after:duration-300 hover:after:scale-x-100">
              Contact
            </a>
          </div>

          <a
            href="#contact"
            className="hidden rounded-full bg-white px-6 py-3 text-sm font-semibold text-stone-900 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-100 hover:shadow-xl md:block"
          >
            Make an Enquiry
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full p-2 transition hover:bg-white/10 md:hidden"
            aria-label="Toggle navigation menu"
          >
            <Menu size={25} />
          </button>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-white/10 bg-stone-950/95 px-6 py-6 text-sm text-white backdrop-blur-md md:hidden">
            <a href="#home" onClick={closeMenu} className="transition hover:text-amber-300">Home</a>
            <a href="#about" onClick={closeMenu} className="transition hover:text-amber-300">About</a>
            <a href="#experiences" onClick={closeMenu} className="transition hover:text-amber-300">Experiences</a>
            <a href="#contact" onClick={closeMenu} className="transition hover:text-amber-300">Contact</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[760px] items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=2000&q=90')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-stone-950/80 via-stone-900/55 to-amber-950/40" />

        <div className="relative mx-auto w-full max-w-7xl px-6 pb-40 pt-32 lg:px-10">
          <div className="max-w-2xl text-white">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-amber-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
              Your getaway starts here
            </span>

            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
              Find your place.
              <br />
              <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-amber-500 bg-clip-text font-light italic text-transparent">
                Feel at home.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-stone-200 md:text-lg">
              Discover stays that bring together comfort, beautiful
              surroundings, and experiences worth remembering.
            </p>

            <a
              href="#contact"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-amber-700 to-amber-600 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-amber-900/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-amber-900/40"
            >
              Explore Your Stay
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-white/10 backdrop-blur-xl">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-7 text-white sm:grid-cols-3 lg:px-10">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-amber-300/15 p-3 ring-1 ring-amber-300/30">
                <MapPin className="text-amber-300" size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold">Beautiful Locations</p>
                <p className="text-xs text-stone-300">Explore new places</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-amber-300/15 p-3 ring-1 ring-amber-300/30">
                <CalendarDays className="text-amber-300" size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold">Easy Enquiries</p>
                <p className="text-xs text-stone-300">Plan your next getaway</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-amber-300/15 p-3 ring-1 ring-amber-300/30">
                <ArrowRight className="text-amber-300" size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold">Memorable Stays</p>
                <p className="text-xs text-stone-300">Make every moment count</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative overflow-hidden px-6 py-28 lg:px-10">
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-amber-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&q=85"
              alt="Beautiful and comfortable stay interior"
              className="h-[480px] w-full rounded-3xl object-cover shadow-2xl shadow-stone-900/15"
            />
            <div className="absolute -bottom-8 -right-4 hidden rounded-2xl bg-gradient-to-br from-amber-800 to-amber-900 px-8 py-7 text-white shadow-xl sm:block">
              <p className="text-3xl font-semibold tracking-[0.15em]">EKOSTAY</p>
              <p className="mt-1 text-[11px] tracking-[0.3em] text-amber-200">STAY DIFFERENT</p>
            </div>
          </div>

          <div className="md:pl-8">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-amber-800">
              Welcome to Ekostay
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-stone-900 md:text-5xl">
              More than just a place to stay.
            </h2>

            <p className="mt-7 leading-8 text-stone-600">
              At Ekostay, we believe every getaway should feel special.
              We bring together welcoming spaces, comfort, and beautiful
              surroundings to make your travel experience memorable.
            </p>

            <p className="mt-4 leading-8 text-stone-600">
              Whether you're planning a relaxing break, a family holiday,
              or a weekend with friends, we're here to help you find
              a stay that feels right.
            </p>

            <a
              href="#experiences"
              className="group mt-9 inline-flex items-center gap-3 border-b-2 border-amber-800/70 pb-2 text-sm font-semibold text-amber-800 transition-all duration-300 hover:border-amber-800 hover:gap-5"
            >
              Discover More
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section id="experiences" className="relative bg-gradient-to-b from-stone-100 to-[#f8f6f2] px-6 py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-amber-800">
              The Ekostay Experience
            </p>

            <h2 className="text-4xl font-semibold tracking-tight text-stone-900 md:text-5xl">
              Made for moments that matter.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-stone-600">
              Find the perfect setting for your next escape and make
              memories along the way.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {experiences.map((experience) => (
              <article
                key={experience.title}
                className="group overflow-hidden rounded-3xl bg-white shadow-md shadow-stone-900/5 ring-1 ring-stone-900/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-900/10"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={experience.image}
                    alt={experience.title}
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                </div>

                <div className="p-8">
                  <h3 className="text-xl font-semibold text-stone-900">
                    {experience.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    {experience.description}
                  </p>

                  <a
                    href="#contact"
                    className="group/link mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-800 transition hover:text-amber-900"
                  >
                    Enquire Now
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover/link:translate-x-1"
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section id="contact" className="relative px-6 py-28 lg:px-10">
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-amber-100/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-amber-800">
              Let's plan your getaway
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-stone-900 md:text-5xl">
              Your next escape is just an enquiry away.
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-stone-600">
              Tell us a little about your plans. Share your details and
              our team will get in touch with you.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-4 rounded-2xl border border-stone-200/70 bg-white/70 p-5 shadow-sm backdrop-blur-sm transition hover:shadow-md">
                <div className="rounded-xl bg-gradient-to-br from-amber-100 to-amber-50 p-3 text-amber-800 shadow-inner">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-900">
                    Get in touch
                  </p>
                  <p className="text-sm text-stone-500">
                    Share your contact details with us.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-stone-200/70 bg-white/70 p-5 shadow-sm backdrop-blur-sm transition hover:shadow-md">
                <div className="rounded-xl bg-gradient-to-br from-amber-100 to-amber-50 p-3 text-amber-800 shadow-inner">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-900">
                    Send an enquiry
                  </p>
                  <p className="text-sm text-stone-500">
                    Let us know what kind of stay you're looking for.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-2xl shadow-stone-900/10 ring-1 ring-stone-900/5 sm:p-11">
            <h3 className="text-2xl font-semibold text-stone-900">
              Make an Enquiry
            </h3>

            <p className="mb-8 mt-2 text-sm text-stone-500">
              Fill in your details and we'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-stone-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputStyle}
                  required
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-stone-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-stone-700">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone"
                    className={inputStyle}
                    required
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-stone-700">
                    Check-in
                  </label>
                  <input
                    type="date"
                    name="checkIn"
                    value={form.checkIn}
                    onChange={handleChange}
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-stone-700">
                    Check-out
                  </label>
                  <input
                    type="date"
                    name="checkOut"
                    value={form.checkOut}
                    onChange={handleChange}
                    min={form.checkIn || undefined}
                    className={inputStyle}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-stone-700">
                  Number of Guests
                </label>
                <div className="relative">
                  <select
                    name="guests"
                    value={form.guests}
                    onChange={handleChange}
                    className={`${inputStyle} appearance-none`}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6+ Guests</option>
                  </select>
                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-stone-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-stone-700">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us a little about your plans..."
                  rows={4}
                  className={`${inputStyle} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-amber-800 to-amber-700 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-amber-900/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-amber-900/35"
              >
                Submit Enquiry
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative overflow-hidden bg-gradient-to-b from-stone-900 to-stone-950 px-6 py-16 text-white lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold tracking-[0.25em]">
              EKOSTAY
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-stone-400">
              Discover beautiful stays, experience comfort, and make
              every getaway memorable.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-amber-300">
              Quick Links
            </h3>
            <div className="flex flex-col gap-3 text-sm text-stone-400">
              <a href="#home" className="w-fit transition hover:translate-x-1 hover:text-white">Home</a>
              <a href="#about" className="w-fit transition hover:translate-x-1 hover:text-white">About</a>
              <a href="#experiences" className="w-fit transition hover:translate-x-1 hover:text-white">
                Experiences
              </a>
              <a href="#contact" className="w-fit transition hover:translate-x-1 hover:text-white">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-amber-300">
              Follow Us
            </h3>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex items-center gap-3 text-sm text-stone-400 transition hover:text-white"
            >
              Instagram
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="mt-4 block w-fit text-sm text-stone-400 transition hover:text-white"
            >
              Facebook
            </a>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} Ekostay. All rights reserved.
        </div>
      </footer>

      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-950/60 px-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-success-title"
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-10 text-center shadow-2xl ring-1 ring-stone-900/5">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/60">
              <CheckCircle2 size={44} className="text-emerald-500" />
            </div>

            <h3
              id="enquiry-success-title"
              className="text-2xl font-semibold tracking-tight text-stone-900"
            >
              Enquiry Received!
            </h3>

            <p className="mt-3 text-sm leading-7 text-stone-600">
              Thank you for reaching out. Our team has received your enquiry
              and will get in touch with you soon.
            </p>

            <button
              type="button"
              onClick={() => setShowSuccess(false)}
              className="mt-8 w-full rounded-xl bg-gradient-to-r from-amber-800 to-amber-700 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-amber-900/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-amber-900/35"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;