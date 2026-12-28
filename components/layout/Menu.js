import Link from "next/link"

export default function Menu() {
  return (
    <ul className="main-menu__list">
      <li><Link href="/">Naslovna</Link></li>

      <li className="dropdown">
        <Link href="/o-nama">O nama</Link>
        <ul>
          <li><Link href="/tim">Tim</Link></li>
        </ul>
      </li>

      <li className="dropdown">
        <Link href="/b-kategorija">B kategorija</Link>
        <ul>
          <li><Link href="/cjenovnik">Cjenovnik</Link></li>
          {/* <li><Link href="/vodic-za-pocetnike">Vodič za početnike</Link></li> */}
        </ul>
      </li>

      {/* Nova kartica teorija */}
      <li className="dropdown">
        <Link href="#">Teorija</Link>
        <ul>
          <li><Link href="/raspored">Program teorijske obuke</Link></li>
          <li><Link href="https://mirav-auto-skola.vercel.app/">Testovi online</Link></li>
        </ul>
      </li>

      <li><Link href="/blog">Blog</Link></li>
      <li><Link href="/galerija">Galerija</Link></li>
      <li><Link href="/kontakt">Kontakt</Link></li>
    </ul>
  )
}
