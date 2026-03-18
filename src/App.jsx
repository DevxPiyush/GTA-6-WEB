import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const App = () => {
  const [showcontent, setshowcontent] = useState(false);

  // splash animation
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "power4.inOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "expo.inOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          const svg = document.querySelector(".svg");
          if (svg) svg.remove();
          setshowcontent(true);
          this.kill();
        }
      },
    });
  }, []);

  // mouse animation
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(".landing", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: -1,
      ease: "expo.inOut",
    });

    gsap.from(".btmbar", {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: "expo.out",
    });

    gsap.from(".secondd", {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: "expo.out",
      scrollTrigger: {
        scroller: "body",
        trigger: ".secondd",
        start: "top 55%",
        end: "top 20%",
        markers: true,
        scrub: 2,
      },
    });

    const main = document.querySelector(".main");

    const handler = (e) => {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;

      gsap.to(".imagesdiv .text", {
        x: `${xMove * 0.5}%`,
        scale: 1.02,
      });

      gsap.to(".sky", {
        x: xMove,
      });

      gsap.to(".backgroundd", {
        x: xMove * 0.7,
        scale: 1.02,
      });
    };

    main?.addEventListener("mousemove", handler);

    return () => {
      main?.removeEventListener("mousemove", handler);
    };
  }, [showcontent]);

  return (
    <>
      {/* splash */}
      <div className="svg fixed top-0 left-0 z-[100] w-full h-screen flex items-center justify-center bg-black">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="ArialBlackCustom"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>

          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>

      {showcontent && (
        <div className="main w-full bg-black overflow-hidden">
          {/* LANDING */}
          <div className="landing w-full h-screen bg-black rotate-[-10deg] scale-[1.7]">
            {/* navbar */}
            <div className="navbar absolute z-[20] top-0 left-0 w-full py-5 px-6">
              <div className="logo flex items-center gap-5">
                <div className="flex flex-col gap-1">
                  <div className="w-10 h-1 mt-2 bg-white"></div>
                  <div className="w-8 h-1 bg-white"></div>
                  <div className="w-6 h-1 bg-white"></div>
                </div>
                <h3 className="text-3xl text-white">Rockstar</h3>
              </div>
            </div>

            {/* images */}
            <div className="imagesdiv relative w-full h-screen overflow-hidden">
              <img
                src="./sky.png"
                className="sky absolute w-full h-full object-cover scale-[1.1]"
                alt=""
              />

              <img
                src="./bg.png"
                className="backgroundd absolute w-full h-full object-cover"
                alt=""
              />

              <div className="text absolute flex flex-col gap-2 top-[2%] left-1/2 -translate-x-1/2 text-white">
                <h1 className="text-7xl -ml-20">grand</h1>
                <h1 className="text-7xl ml-10">theft</h1>
                <h1 className="text-7xl -ml-20">auto</h1>
              </div>

              <img
                src="./girlbg.png"
                className="absolute -bottom-[38%] left-1/2 -translate-x-1/2 scale-[0.9]"
                alt=""
              />
            </div>

            {/* bottom bar */}
            <div className="btmbar absolute bottom-0 left-0 w-full py-12 px-6 text-white bg-gradient-to-b from-transparent to-black">
              <div className="flex items-center gap-5">
                <i className="ri-arrow-down-line text-2xl border border-white rounded-full px-2"></i>
                <h3 className="text-xl font-bold font-[Helvetica]">
                  Scroll down
                </h3>
              </div>

              <img
                src="./ps5.png"
                className="absolute top-1/2 left-1/2 h-[75px] -translate-x-1/2 -translate-y-1/2"
                alt=""
              />
            </div>
          </div>

          {/* SECOND SECTION */}
          <div className=" secondd w-full h-screen px-10 flex items-center justify-center bg-black">
            <div className="flex w-full h-[80%]">
              <div className="w-1/2 relative h-full">
                <img
                  src="./imag.png"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  alt=""
                />
              </div>

              <div className="w-1/2 text-white mt-[5%]">
                <h1 className="text-8xl">Lorem Ipsum making</h1>

                <p className="mt-10 font-bold font-[Helvetica]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Nihil, porro modi excepturi laborum iure culpa...
                </p>

                <p className="mt-2 font-bold font-[Helvetica]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit...
                </p>

                <button className="bg-yellow-300 px-10 py-6 text-black mt-10">
                  Download Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
