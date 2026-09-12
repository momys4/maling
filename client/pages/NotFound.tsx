import { ArrowUpRight, Terminal } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen bg-[#111] px-6 py-8 font-mono text-[#e6e5dc]">
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col justify-center border border-[#e6e5dc]/30 p-6 sm:p-12">
      <div className="mb-8 flex items-center gap-3 text-xs tracking-[0.18em] text-[#7a1d2c]">
        <Terminal size={15} /> MALING WEB3 // COMMUNITY TERMINAL
      </div>
      <p className="mb-3 text-xs text-[#a3a49d]">ERROR 404 / SIGNAL NOT FOUND</p>
      <h1 className="mb-5 font-display text-8xl leading-[0.8] text-[#7a1d2c] sm:text-[10rem]">LOST?</h1>
      <p className="max-w-md text-sm leading-7 text-[#a3a49d]">Halaman ini tidak ada di peta operasi. Kembali ke basecamp untuk melanjutkan pencarian opportunity.</p>
      <Link className="pixel-button pixel-button-light mt-8 w-fit" to="/">
        RETURN TO BASE <ArrowUpRight size={16} />
      </Link>
    </div>
  </div>
);

export default NotFound;
