export default function Hero() {
    return (
        <div className="w-full max-w-2xl bg-cream border border-paper-line rounded shadow-note overflow-hidden -rotate-[0.3deg]">
            <div className="flex border-b border-paper-line bg-paper-top font-mono text-[0.78rem] overflow-x-hidden">
                <div className="relative border-r border-paper-line bg-cream px-[18px] py-2.5 font-semibold text-ink">
                    about.js
                    <span className="absolute inset-x-0 -bottom-px h-0.5 bg-pink" />
                </div>
                <div className="border-r border-paper-line px-[18px] py-2.5 text-ink-soft">
                    projects.js
                </div>
                <div className="border-r border-paper-line px-[18px] py-2.5 text-ink-soft">
                    contact.txt
                </div>
            </div>

            {/* Code body */}
            <div className="grid grid-cols-[32px_1fr] gap-x-4 font-mono text-[0.95rem] px-9 py-8">
                <span className="text-right text-paper-line-soft leading-[1.9]">1</span>
                <span className="text-ink-soft leading-[1.9]">{"/**"}</span>

                <span className="text-right text-paper-line-soft leading-[1.9]">2</span>
                <span className="text-ink-soft leading-[1.9]">
          * hi, I&apos;m Darius — a software engineer who codes to make things
        </span>

                <span className="text-right text-paper-line-soft leading-[1.9]">3</span>
                <span className="text-ink-soft leading-[1.9]">{"*/"}</span>

                <span className="text-right text-paper-line-soft leading-[1.9]">4</span>
                <span className="leading-[1.9]">&nbsp;</span>

                <span className="text-right text-paper-line-soft leading-[1.9]">5</span>
                <span className="leading-[1.9] font-display font-bold text-ink">
          <span className="text-teal font-semibold">function</span> makeSomething() {"{"}
        </span>

                <span className="text-right text-paper-line-soft leading-[1.9]">6</span>
                <span className="leading-[1.9] font-display font-bold text-ink">
          &nbsp;&nbsp;<span className="text-teal font-semibold">return</span> curiosity + craft
          <span className="inline-block h-[1.1em] w-[9px] bg-ink animate-blink align-text-bottom ml-1" />
        </span>

                <span className="text-right text-paper-line-soft leading-[1.9]">7</span>
                <span className="leading-[1.9] font-display font-bold text-ink">{"}"}</span>
            </div>
        </div>
    );
}