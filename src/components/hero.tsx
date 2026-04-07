import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="o-nas"
      className="relative w-full h-[70vh] flex items-center overflow-hidden bg-gray-50"
    >
      <Image
        alt="Tlo"
        src="/hero_tlo.jpg"
        fill
        className="object-cover z-0"
        priority
      ></Image>

      <div className="absolute inset-0 z-10 bg-linear-to-r from-white via-white/20 to-transparent"></div>
      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold text-gray-900 italic mb-4">
            Hygge Beskid
          </h1>
          <p className="text-xl text-gray-800 mb-8 leading-relaxed">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Minus
            molestias architecto mollitia dicta! Eum, dicta officia! Unde, a
            dignissimos? Illum tempora cum quo dolores distinctio magni aliquam
            ex libero esse.
          </p>
          <div className="flex gap-4">
            <Link
              href="#rezerwacja"
              className="bg-[#6C0D07] text-white px-8 py-3 rounded-full  inline-block font-medium"
            >
              Sprawdź terminy
            </Link>
            <Link
              href="#galeria"
              className="bg-[#EEEEEA] text-black px-8 py-3 rounded-full  inline-block font-medium"
            >
              Galeria
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
