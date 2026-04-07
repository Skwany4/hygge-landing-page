import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <nav>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/LOGO.jpg" alt="HYGGE BESKID" width={100} height={100} />
          <div className="font-bold italic text-xl tracking-tight text-gray-900">
            Hygge Beskid
          </div>
        </Link>
        <ul className="flex gap-6 items-center">
          <li>
            <Link href="#o-nas">O nas</Link>
          </li>
          <li>
            <Link href="#galeria">Galeria</Link>
          </li>
          <li>
            <Link href="#rezerwacja">Rezerwacja</Link>
          </li>
          <li>
            <Link href="#lokalizacja">Lokalizacja</Link>
          </li>
          <li>
            <Link href="#kontakt">Kontakt</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
