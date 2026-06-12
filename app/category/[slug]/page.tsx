import Link from "next/link";
import { menuCategories, menuItems, restaurant } from "../../restaurantData";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;

  const category = menuCategories.find((cat) => cat.slug === slug);
  const items = menuItems.filter((item) => item.category === slug);

  if (!category) {
    return (
      <main className="min-h-screen bg-white px-5 py-20 text-center">
        <h1 className="text-4xl font-black">Category Not Found</h1>
        <Link href="/" className="mt-6 inline-block text-red-600 font-bold">
          Back To Home
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <header className="bg-slate-950 px-5 py-6 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="text-xl font-black">
            Hawai Adda
          </Link>
          <a
            href={`https://wa.me/${restaurant.whatsapp}`}
            target="_blank"
            className="rounded-full bg-green-600 px-5 py-2 font-bold"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <section className="bg-slate-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="font-bold text-red-300">
            ← Back To Home
          </Link>
          <h1 className="mt-8 text-5xl font-black md:text-7xl">
            {category.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">
            {category.description}
          </p>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.name} className="rounded-3xl bg-white p-7 shadow-sm">
              <h2 className="text-2xl font-black">{item.name}</h2>
              <p className="mt-4 text-3xl font-black text-red-600">
                {item.price}
              </p>
              <a
                href={`https://wa.me/${restaurant.whatsapp}?text=Hello Hawai Adda, I want to order/enquire about ${item.name}.`}
                target="_blank"
                className="mt-6 inline-block rounded-full bg-slate-950 px-6 py-3 font-bold text-white"
              >
                Enquire
              </a>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}