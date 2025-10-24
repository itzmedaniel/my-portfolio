import React, { useEffect, useRef } from "react";
// import anime dynamically inside useEffect to avoid package export/resolution issues at build-time

const Blob = ({ style, className }) => <div className={className} style={style} />;

const Background = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    let anims = [];

    const run = async () => {
      try {
        const mod = await import("animejs");
        console.debug("Background: anime module loaded", !!mod);
        const anime = mod && (mod.default || mod);
        if (!mounted || !anime) return;

        const nodes = containerRef.current?.querySelectorAll(".bg-blob");
        if (!nodes || nodes.length === 0) return;

        nodes.forEach((node, i) => {
          const animation = anime({
            targets: node,
            translateX: [
              { value: () => anime.random(-120, 120), duration: 4000 + i * 200, easing: "easeInOutSine" },
              { value: () => anime.random(-120, 120), duration: 4500 + i * 300, easing: "easeInOutSine" },
            ],
            translateY: [
              { value: () => anime.random(-80, 80), duration: 4200 + i * 300, easing: "easeInOutSine" },
              { value: () => anime.random(-80, 80), duration: 4700 + i * 200, easing: "easeInOutSine" },
            ],
            scale: [
              { value: () => 1 + Math.random() * 0.35, duration: 3000 + i * 200, easing: "easeInOutSine" },
              { value: 1, duration: 3000 + i * 200, easing: "easeInOutSine" },
            ],
            loop: true,
            direction: "alternate",
            autoplay: true,
            delay: i * 120,
          });

          anims.push(animation);
        });

        // Dial animations: rotate rings and orbit dots
        const dial = containerRef.current.querySelector('.bg-dial');
        if (dial) {
          console.debug("Background: dial found, starting animations");
          const ring1 = dial.querySelector('.ring-1');
          const ring2 = dial.querySelector('.ring-2');
          const dots = dial.querySelectorAll('.orbit-dot');

          if (ring1) {
            anims.push(anime({
              targets: ring1,
              rotate: [0, 360],
              easing: 'linear',
              duration: 24000,
              loop: true
            }));
          }

          if (ring2) {
            anims.push(anime({
              targets: ring2,
              rotate: [0, -360],
              easing: 'linear',
              duration: 18000,
              loop: true
            }));
          }

          // animate dots along circular orbit using translate and rotate center
          dots.forEach((dot, i) => {
            const distance = 140 - i * 30;
            const dur = 6000 + i * 700;
            anims.push(anime({
              targets: dot,
              translateX: [distance, -distance, distance],
              translateY: [0, 0, 0],
              easing: 'easeInOutSine',
              duration: dur,
              loop: true,
              direction: 'alternate',
              delay: i * 300
            }));
          });
        }
      } catch (err) {
        // If anime fails to load, don't block the app — leave static blobs
        console.debug('Background: anime load failed', err);
      }
    };

    run();

    return () => {
      mounted = false;
      anims.forEach((a) => a.pause && a.pause());
      anims = [];
    };
  }, []);

  return (
    <div ref={containerRef} className="bg-anim-container pointer-events-none fixed inset-0 -z-10">
      <Blob className="bg-blob" style={{ "--i": 0 }} />
      <Blob className="bg-blob" style={{ "--i": 1 }} />
      <Blob className="bg-blob" style={{ "--i": 2 }} />
      <Blob className="bg-blob" style={{ "--i": 3 }} />
      <Blob className="bg-blob" style={{ "--i": 4 }} />

      {/* Animated dial (SVG) placed to the right center */}
      <div className="bg-dial-container" aria-hidden="true">
        <svg className="bg-dial" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g1" x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#6a11cb" />
              <stop offset="50%" stopColor="#2575fc" />
              <stop offset="100%" stopColor="#00c9ff" />
            </linearGradient>
          </defs>

          <g className="dial-group" transform="translate(200,200)">
            <circle className="dial-ring ring-1" r="140" fill="none" stroke="url(#g1)" strokeWidth="8" strokeOpacity="0.14" />
            <circle className="dial-ring ring-2" r="110" fill="none" stroke="url(#g1)" strokeWidth="6" strokeOpacity="0.18" />
            <g className="orbit-dots" >
              <circle className="orbit-dot" r="4" fill="#ff6b6b" cx="140" cy="0" />
              <circle className="orbit-dot" r="3" fill="#ffd166" cx="110" cy="0" />
              <circle className="orbit-dot" r="2.5" fill="#06d6a0" cx="80" cy="0" />
            </g>
            <g className="center-pattern" opacity="0.08">
              <circle r="48" fill="#000" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
};

export default Background;
