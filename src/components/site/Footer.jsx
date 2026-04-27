import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="relative border-t border-[#1A253D] bg-[#050811] mt-0">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2">
          <div className="font-mono-overline text-[#5AC8FA] mb-3">Lake Louise Alberta</div>
          <div className="font-display text-4xl md:text-5xl text-white leading-none">
            ELITE TECHNICAL<br />SKI COACHING
          </div>
          <p className="text-white/60 max-w-sm mt-5 text-sm leading-relaxed">
            Small-group (max 4) high-performance training for advanced and expert skiers. Biomechanics-driven. Examiner-led.
          </p>
        </div>
        <div>
          <div className="font-mono-overline text-white/50 mb-4">Navigate</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/coaches" className="text-white/80 hover:text-[#5AC8FA]">Coaches</Link></li>
            <li><Link to="/camps" className="text-white/80 hover:text-[#5AC8FA]">Camps</Link></li>
            <li><Link to="/ability-levels" className="text-white/80 hover:text-[#5AC8FA]">Ability Levels</Link></li>
            <li><Link to="/video-submission" className="text-white/80 hover:text-[#5AC8FA]">Video Submission</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-mono-overline text-white/50 mb-4">Contact</div>
          <ul className="space-y-2 text-sm text-white/80">
            <li data-testid="footer-email">elite@lakelouiseski-coaching.ca</li>
            <li data-testid="footer-phone">+1 (403) 000-0000</li>
            <li data-testid="footer-address">Lake Louise, AB · Canada</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#1A253D] px-6 md:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/50">
        <div>© {new Date().getFullYear()} Lake Louise Elite Ski Coaching. All rights reserved.</div>
        <div className="font-mono-overline">Built for high-performance skiing</div>
      </div>
    </footer>
  );
}
