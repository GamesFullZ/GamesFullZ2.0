import Link from 'next/link';
import { Gamepad, Send } from 'lucide-react';

const XIcon = (props: React.SVGProps<SVGSVGElement>) =>
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="currentColor"
  {...props}>

    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231L18.244 2.25zM17.633 19.75h1.666L7.13 4.25H5.357l12.276 15.5z" />
  </svg>;


const DiscordIcon = (props: React.SVGProps<SVGSVGElement>) =>
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="currentColor"
  {...props}>

    <path d="M20.317 4.369a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.369-.42.839-.579 1.239a18.266 18.266 0 00-6.411-.011.065.065 0 00-.071-.058 19.818 19.818 0 00-4.885 1.515.068.068 0 00-.05.022c-1.815 4.066-1.815 8.032.022 12.122a.072.072 0 00.05.022 20.16 20.16 0 004.885 1.515.065.065 0 00.071-.058c.171-.411.33-.822.479-1.249a.07.07 0 00-.037-.079 16.786 16.786 0 01-3.388-2.833.065.065 0 01-.022-.071c.022-.022.033-.044.054-.066a15.153 15.153 0 002.772-2.222.065.065 0 01.071-.022A16.29 16.29 0 0112 14.179a16.29 16.29 0 012.92.356c.033.011.066.022.071.022a15.153 15.153 0 002.772 2.222c.022.022.033.044.054.066a.065.065 0 01-.022.071 16.786 16.786 0 01-3.388 2.833.07.07 0 00-.037.079c.148.427.308.838.479 1.249a.065.065 0 00.071.058 20.16 20.16 0 004.885-1.515.072.072 0 00.05-.022c1.86-4.066 1.86-8.032.022-12.122a.068.068 0 00-.05-.022zM8.02 14.288c-.839 0-1.515-.81-1.515-1.815s.676-1.815 1.515-1.815S9.535 11.66 9.535 12.66s-.676 1.628-1.515 1.628zm7.96 0c-.839 0-1.515-.81-1.515-1.815s.676-1.815 1.515-1.815S17.5 11.66 17.5 12.66s-.676 1.628-1.515 1.628z" />
  </svg>;


const Footer = () => {
  const socialLinks = [
  { href: "https://x.com/GamesFull", icon: XIcon, name: 'Twitter' },
  { href: "https://discord.gg/gamesfull", icon: DiscordIcon, name: 'Discord' },
  { href: "https://t.me/GamesFull", icon: Send, name: 'Telegram' }];


  return (
    <footer className="bg-background">
      <div className="container mx-auto px-6 pt-16 pb-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <Gamepad className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-text-primary !whitespace-pre-line">GamesFullZ</span>
            </Link>
            <p className="mt-4 text-sm text-text-secondary leading-relaxed !whitespace-pre-line">Bienvenido a GamesFullZ. Una web dedicada puramente a juegos, la cual te permite acceder a Tus Juegos Favoritos. Sé parte de esta pequeña comunidad gamer.

            </p>
            <div className="mt-6 flex items-center gap-x-4">
              {socialLinks.map(({ href, icon: Icon, name }) =>
              <a key={name} href={href} aria-label={name} target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary transition-colors">
                  <Icon className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>

          <div className="lg:justify-self-center">
            <p className="font-semibold text-text-primary">Legal</p>
            <ul className="mt-4 space-y-3">
              <li><Link href="#" className="text-sm text-text-secondary hover:text-primary transition-colors">Términos y condiciones</Link></li>
              <li><Link href="#" className="text-sm text-text-secondary hover:text-primary transition-colors">DMCA</Link></li>
              <li><Link href="#" className="text-sm text-text-secondary hover:text-primary transition-colors">Política de privacidad</Link></li>
            </ul>
          </div>

          <div className="lg:justify-self-center">
            <p className="font-semibold text-text-primary">Soporte</p>
            <ul className="mt-4 space-y-3">
              <li><Link href="#" className="text-sm text-text-secondary hover:text-primary transition-colors">Preguntas frecuentes</Link></li>
              <li><Link href="#" className="text-sm text-text-secondary hover:text-primary transition-colors">Sitemap</Link></li>
              <li><Link href="#" className="text-sm text-text-secondary hover:text-primary transition-colors">Contacto</Link></li>
            </ul>
          </div>
          
          <div className="lg:justify-self-center">
            <p className="font-semibold text-text-primary">Más</p>
            <ul className="mt-4 space-y-3">
            </ul>
          </div>
        </div>

        <hr className="my-8 border-border" />

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Copyright © 2024–2025 | Gamesfull.app
          </p>
          <div className="flex items-center gap-x-4">
            {socialLinks.map(({ href, icon: Icon, name }) =>
            <a key={name} href={href} aria-label={name} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Icon className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>);

};

export default Footer;