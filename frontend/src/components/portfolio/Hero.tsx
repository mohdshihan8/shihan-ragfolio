
const css = `* { margin: 0; padding: 0; box-sizing: border-box; }
.hero-root { background: #000000; color: #FFFFFF; font-family: 'Manrope', sans-serif; }
.hero { position: relative; width: 100%; min-height: 100svh; height: 100svh; overflow: hidden; background: #000000; display: flex; justify-content: center; align-items: center; isolation: isolate; }
.word { position: absolute; z-index: 1; font-family: 'Anton', sans-serif; font-weight: 400; color: #FFFFFF; text-transform: uppercase; line-height: 0.85; white-space: nowrap; pointer-events: none; letter-spacing: -0.025em; }
.word-top { top: 5%; left: 50%; transform: translateX(-50%); font-size: clamp(6rem, 17vw, 17rem); }
.word-middle { top: 35%; right: 3%; font-size: clamp(6rem, 17vw, 17rem); }
.word-bottom { bottom: -2%; left: 50%; transform: translateX(-50%); font-size: clamp(4rem, 13vw, 13rem); z-index: 1; }
.portrait { position: absolute; z-index: 2; bottom: 0; left: 50%; transform: translateX(-50%); height: 88%; width: auto; max-width: 90%; object-fit: contain; object-position: bottom center; pointer-events: none; filter: drop-shadow(0 0 35px rgba(255,255,255,0.08)); }
.intro {
  position: absolute;
  z-index: 4;
  top: 48%;
  left: 5%;
  width: min(270px, 25%);
  transform: translateY(-50%);
  text-align: left;
}
.intro-label { font-size: 0.8rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 12px; }
.intro h1 { font-family: 'Anton', sans-serif; font-size: clamp(2.5rem, 4vw, 4.5rem); font-weight: 400; line-height: 0.95; text-transform: uppercase; margin-bottom: 18px; }
.intro p { font-size: 0.85rem; line-height: 1.8; color: rgba(255,255,255,0.75); }
.glow { position: absolute; z-index: 0; width: 450px; height: 450px; border-radius: 50%; background: rgba(255,255,255,0.045); filter: blur(100px); top: 30%; left: 50%; transform: translate(-50%, -50%); pointer-events: none; }
.word-top, .word-middle, .word-bottom { animation: reveal 1.2s ease both; }
.portrait { animation: portraitReveal 1.4s ease both; }
.intro { animation: introReveal 1.2s 0.3s ease both; }
@keyframes reveal { from { opacity: 0; letter-spacing: 0.1em; } to { opacity: 1; letter-spacing: -0.025em; } }
@keyframes portraitReveal { from { opacity: 0; transform: translate(-50%, 35px); } to { opacity: 1; transform: translate(-50%, 0); } }
@keyframes introReveal { from { opacity: 0; transform: translateY(calc(-50% + 25px)); } to { opacity: 1; transform: translateY(-50%); } }
@media (max-width: 900px) {
  .word-top { top: 12%; font-size: 20vw; }
  .word-middle { top: 35%; right: -5%; font-size: 20vw; }
  .word-bottom { font-size: 14vw; }
  .portrait { height: 72%; max-width: 100%; }
  .intro { top: auto; bottom: 3%; left: 50%; transform: translateX(-50%); width: 90%; text-align: center; }
  .intro p { max-width: 520px; margin: auto; }
  .intro h1 { font-size: 2.8rem; }
  @keyframes introReveal { from { opacity: 0; transform: translate(-50%, 25px); } to { opacity: 1; transform: translate(-50%, 0); } }
}
@media (max-width: 600px) {
  .hero { min-height: 100svh; height: 100svh; }
  .word-top { top: 14%; font-size: 23vw; }
  .word-middle { top: 34%; right: -12%; font-size: 23vw; }
  .word-bottom { bottom: 27%; font-size: 15vw; }
  .portrait { height: 62%; max-width: 110%; bottom: 25%; }
  .intro { bottom: 3%; width: 90%; }
  .intro-label { font-size: 0.65rem; }
  .intro h1 { font-size: 2.2rem; margin-bottom: 10px; }
  .intro p { font-size: 0.72rem; line-height: 1.6; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
}
`

export function Hero() {
  return (
    <>
      <style>{css}</style>
      <main className="hero-root">
        <section className="hero">
          <div className="glow" />
          <div className="word word-top">MOHAMMED</div>
          <div className="word word-middle">SHIHAN</div>
          <div className="word word-bottom">SOFTWARE DEVELOPER</div>
          <img src="/transparent.png" alt="Mohammed Shihan" className="portrait" />
          <section className="intro">
            <div className="intro-label">Hi, I&apos;m</div>
            <h1>Mohammed<br />Shihan</h1>
            <p>
              An aspiring Software Developer and AI enthusiast
              passionate about building practical, user-focused
              applications and exploring innovative technologies.
            </p>
          </section>
        </section>
      </main>
    </>
  )
}
