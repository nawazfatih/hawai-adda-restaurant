import Link from "next/link";
import {
  restaurant,
  experiences,
  reviews,
  menuCategories,
  menuItems,
  galleryImages,
} from "./restaurantData";

const popularItems = menuItems.slice(0, 12);

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/95 text-white backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#" className="font-black">
            <span className="text-xl">Hawai Adda</span>
            <p className="text-xs text-red-300">Restaurant & Waterpark</p>
          </a>

          <nav className="hidden gap-6 text-sm font-semibold md:flex">
            <a href="#experiences">Experiences</a>
            <a href="#menu">Menu</a>
            <a href="#airplane">Airplane</a>
            <a href="#waterpark">Waterpark</a>
            <a href="#events">Party Hall</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </nav>

          <a
            href={`tel:${restaurant.phone}`}
            className="rounded-full bg-red-600 px-5 py-2 text-sm font-bold"
          >
            Call Now
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-slate-950 px-5 py-24 text-white md:py-32">
        <div className="absolute inset-0 opacity-25 bg-[url('/restaurant-images/hero/airplane-restaurant.jpg')] bg-cover bg-center" />
        <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 inline-block rounded-full border border-red-400/40 bg-red-500/10 px-4 py-2 text-sm font-bold text-red-200">
              ✈️ Unique Airplane Theme Restaurant
            </p>
            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              {restaurant.tagline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
              {restaurant.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`https://wa.me/${restaurant.whatsapp}`}
                target="_blank"
                className="rounded-full bg-green-600 px-7 py-4 font-bold"
              >
                WhatsApp Booking
              </a>
              <a
                href={restaurant.googleMap}
                target="_blank"
                className="rounded-full bg-red-600 px-7 py-4 font-bold"
              >
                Get Directions
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-5">
              <div>
                <h3 className="text-3xl font-black">{restaurant.reviewsCount}</h3>
                <p className="text-sm text-slate-300">Reviews</p>
              </div>
              <div>
                <h3 className="text-3xl font-black">
                  {restaurant.instagramFollowers}
                </h3>
                <p className="text-sm text-slate-300">Followers</p>
              </div>
              <div>
                <h3 className="text-3xl font-black">{restaurant.rating}</h3>
                <p className="text-sm text-slate-300">Rating</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-4">
            <div className="aspect-[4/5] rounded-[1.5rem] bg-[url('/restaurant-images/hero/waterpark.jpg')] bg-cover bg-center" />
          </div>
        </div>
      </section>

      <section id="experiences" className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold text-red-600">Experiences</p>
          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            Restaurant, Waterpark & Family Fun
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {experiences.map((item) => (
              <div
  key={item.title}
  className="overflow-hidden rounded-3xl border bg-white shadow-sm"
>
  <div
    className="h-56 bg-cover bg-center"
    style={{
      backgroundImage: `url(${item.image})`,
    }}
  />

  <div className="p-7">
    <h3 className="text-2xl font-black">{item.title}</h3>
    <p className="mt-3 text-slate-600">{item.description}</p>
  </div>
</div>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className="bg-slate-100 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold text-red-600">Food Menu</p>
          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            Category Wise Menu
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {menuCategories.map((cat) => (
              <Link
                href={`/category/${cat.slug}`}
                key={cat.slug}
                className="rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <h3 className="text-2xl font-black">{cat.title}</h3>
                <p className="mt-3 text-slate-600">{cat.description}</p>
                <p className="mt-5 font-bold text-red-600">View Items →</p>
              </Link>
            ))}
          </div>

          <h3 className="mt-16 text-3xl font-black">Popular Items</h3>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {popularItems.map((item) => (
              <div key={item.name} className="rounded-3xl bg-white p-6 shadow-sm">
                <p className="text-sm font-bold text-red-600">{item.category}</p>
                <h4 className="mt-2 text-xl font-black">{item.name}</h4>
                <p className="mt-4 text-2xl font-black">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="airplane" className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div className="h-[480px] rounded-[2rem] bg-slate-200 bg-[url('/restaurant-images/hero/airplane-interior.jpg')] bg-cover bg-center" />
          <div>
            <p className="font-bold text-red-600">Airplane Dining</p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Dine Inside A Real Aircraft Theme
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-700">
              Hawai Adda offers a unique aircraft-style dining experience with
              premium seating, travel ambience and photo-friendly interiors.
            </p>
          </div>
        </div>
      </section>

      <section id="waterpark" className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="font-bold text-red-300">Waterpark</p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Water Fun For Families & Kids
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Enjoy water activities, pool fun and kids entertainment with food,
              music and a family-friendly environment.
            </p>
          </div>
          <div className="h-[480px] rounded-[2rem] bg-white/10 bg-[url('/restaurant-images/hero/waterpark.jpg')] bg-cover bg-center" />
        </div>
      </section>

      <section id="events" className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div className="h-[480px] rounded-[2rem] bg-slate-200 bg-[url('/restaurant-images/events/party-hall.jpg')] bg-cover bg-center" />
          <div>
            <p className="font-bold text-red-600">Party Hall</p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Birthday, Engagement & Wedding Events
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-700">
              Book Hawai Adda for birthdays, engagements, anniversaries, family
              functions and premium celebrations.
            </p>

            <form className="mt-8 grid gap-4 rounded-3xl bg-slate-100 p-5">
              <input className="rounded-xl border p-4" placeholder="Your Name" />
              <input className="rounded-xl border p-4" placeholder="Mobile Number" />
              <select className="rounded-xl border p-4">
                <option>Birthday Party</option>
                <option>Engagement Ceremony</option>
                <option>Wedding Event</option>
                <option>Family Gathering</option>
              </select>
              <a
                href={`https://wa.me/${restaurant.whatsapp}?text=Hello Hawai Adda, I want to enquire about party hall booking.`}
                target="_blank"
                className="rounded-xl bg-red-600 p-4 text-center font-bold text-white"
              >
                Enquire On WhatsApp
              </a>
            </form>
          </div>
        </div>
      </section>

      <section id="gallery" className="bg-slate-100 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold text-red-600">Gallery</p>
          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            Explore Hawai Adda
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((img) => (
              <div
                key={img}
                className="h-72 rounded-3xl bg-slate-300 bg-cover bg-center shadow"
                style={{ backgroundImage: `url(${img})` }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold text-red-600">Reviews</p>
          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            Loved By Families
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {reviews.map((review) => (
              <div key={review} className="rounded-3xl border p-7 shadow-sm">
                <p>⭐⭐⭐⭐⭐</p>
                <p className="mt-4 text-slate-700">{review}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-4xl font-black md:text-5xl">
            Visit Hawai Adda Today
          </h2>
          <p className="mt-6 text-slate-300">{restaurant.address}</p>
          <p className="mt-3 text-slate-300">Open: {restaurant.timing}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={`tel:${restaurant.phone}`} className="rounded-full bg-red-600 px-7 py-4 font-bold">
              Call Now
            </a>
            <a href={`https://wa.me/${restaurant.whatsapp}`} target="_blank" className="rounded-full bg-green-600 px-7 py-4 font-bold">
              WhatsApp
            </a>
            <a href={restaurant.googleMap} target="_blank" className="rounded-full border border-white/30 px-7 py-4 font-bold">
              Directions
            </a>
          </div>
        </div>
      </section>

      <a
        href={`https://wa.me/${restaurant.whatsapp}`}
        target="_blank"
        className="fixed bottom-5 right-5 z-50 rounded-full bg-green-600 px-6 py-4 font-bold text-white shadow-2xl"
      >
        WhatsApp
      </a>
    </main>
  );
}