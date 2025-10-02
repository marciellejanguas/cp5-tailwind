export default function Footer() {
  return (
    <footer className="bg-indigo-100 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-1 flex flex-col md:flex-row items-center md:justify-between gap-2">
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Meu Blog de Viagem
        </p>

        <nav className="flex items-center gap-5">
          <a
            href="https://instagram.com/marciellejanguas"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="transition hover:text-pink-400"
            title="Instagram"
          >
            {/* SVG inline: não precisa instalar nada */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
              className="w-6 h-6 fill-current">
              <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3h10zm-5 3.5A5.5 5.5 0 1 0 17.5 13 5.51 5.51 0 0 0 12 7.5zm0 2A3.5 3.5 0 1 1 8.5 13 3.5 3.5 0 0 1 12 9.5zm5.25-3.25a.75.75 0 1 0 .75.75.75.75 0 0 0-.75-.75z"/>
            </svg>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/marciellejanguas"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition hover:text-white"
            title="GitHub"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
              className="w-6 h-6 fill-current">
              <path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.19 1.75 1.19 1.02 1.74 2.68 1.24 3.34.95.1-.74.4-1.24.72-1.52-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .98-.31 3.2 1.18a11.1 11.1 0 0 1 5.83 0c2.22-1.49 3.2-1.18 3.2-1.18.63 1.59.24 2.77.12 3.06.74.81 1.18 1.84 1.18 3.1 0 4.42-2.7 5.39-5.27 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z"/>
            </svg>
          </a>
        </nav>
      </div>
    </footer>
  );
}
