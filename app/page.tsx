import HeroSlider from "./_components/HeroSlider";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-16">
      <HeroSlider />
      <section className="text-center">
        <h2 className="text-4xl font-bold mb-4 text-gray-800 dark:text-white">
          Welcome to the Shoping App
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Your one-stop shop for the latest trends and high-quality products. Explore our collections and find something you love.
        </p>
        <Link href="/products" className="mt-8 inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-blue-700 transition-transform transform hover:scale-105">
            Shop Now
        </Link>
      </section>
    </div>
  );
}
