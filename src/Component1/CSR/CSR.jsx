import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaLeaf } from "react-icons/fa";
import { GoArrowUpRight } from "react-icons/go";

const csrImage =
  "https://www.binaryfoundation.org/wp-content/uploads/2024/06/WhatsApp-Image-2024-06-07-at-10.14.07-AM-1-1024x770.jpeg";

const organicShape = `
  M 280,25
  C 420,5 550,65 560,180
  C 570,260 490,280 515,330
  C 550,395 480,470 385,460
  C 310,452 295,400 240,410
  C 115,445 25,365 35,240
  C 40,125 125,30 280,25
  Z
`;

const CSR = () => {
  const clipId = useId();
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: {
      opacity: 0,
      y: reduceMotion ? 0 : 25,
    },
    whileInView: {
      opacity: 1,
      y: 0,
    },
    viewport: {
      once: true,
    },
    transition: {
      duration: 0.7,
      delay,
      ease: "easeOut",
    },
  });

  return (
    <section className="relative isolate mt-[20px] mb-0 overflow-hidden bg-[#F1F6F9]">

      {/* Diagonal Light Purple Background */}
      <motion.div
        aria-hidden="true"
        initial={{
          x: reduceMotion ? 0 : -150,
          opacity: 0,
        }}
        whileInView={{
          x: 0,
          opacity: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 1.2,
          ease: "easeOut",
        }}
        className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[58%]"
        style={{
          background:
            "linear-gradient(135deg, #201D58 0%, #201D58 50%, #201D58 100%)",
          clipPath:
            "polygon(0 0, 76% 0, 100% 100%, 0 100%)",
        }}
      />

      {/* Animated Purple Glow */}
      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? {}
            : {
                scale: [1, 1.3, 1],
                opacity: [0.08, 0.16, 0.08],
              }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-20 top-0 h-[400px] w-[400px] rounded-full bg-[#201D58] opacity-10 blur-[130px]"
      />

      {/* Top Right Dotted Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-44 w-44 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(#4640BF 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />

      {/* Bottom Left Dotted Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-36 w-36 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(#4640BF 1.5px, transparent 1.5px)",
          backgroundSize: "12px 12px",
        }}
      />

      {/* Decorative Background Circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full border border-[#201D58]/10"
      />

      {/* Main Container */}
      <div className="Container relative z-10">

        {/* Equal Height Layout */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-10">

          {/* LEFT SIDE - CONTENT */}
          <motion.div
            initial={{
              opacity: 0,
              x: reduceMotion ? 0 : -60,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.9,
              ease: "easeOut",
            }}
            className="relative z-20 flex min-w-0 flex-col items-start justify-center py-[20px] lg:col-span-6"
          >

            {/* CSR Label */}
            <motion.p
              {...reveal(0.1)}
              className="mb-6 flex items-center gap-3 font-Rajdhani text-sm font-bold uppercase tracking-[0.24em] text-[#ffffff] sm:text-base"
            >
              <span className="h-px w-8 bg-[#ffffff]" />
             BINARY FOUNDATION
              <span className="h-px w-8 bg-[#ffffff]" />
            </motion.p>

            {/* Main Heading */}
            <h2 className="mb-8 whitespace-nowrap font-Rajdhani text-[clamp(1.5rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#ffffff]">

              <motion.span
                {...reveal(0.2)}
                className="block"
              >
                Technology{" "}
                <span className="text-[#ffffff]">
                  with a Purpose <br/>CSR
                </span>
              </motion.span>

            </h2>

            {/* Original Content */}
            <motion.p
              {...reveal(0.35)}
              className="mt-0 max-w-2xl font-Rajdhani text-lg font-medium leading-relaxed text-[#ffffff] sm:text-xl"
            >
              At Binary Foundation, we are committed to giving
              back. Our CSR initiatives focus on educating
              underprivileged children, assisting seniors,
              nurturing the environment and skilling youth.
            </motion.p>

            {/* Explore Foundation Button */}
            <motion.a
              {...reveal(0.45)}
              href="https://www.binaryfoundation.org/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={
                reduceMotion ? {} : { x: 5 }
              }
              className="group relative mt-8 inline-flex items-center gap-4 overflow-hidden rounded-full border border-[#4640BF] bg-[#ffffff] px-5 py-2.5 font-Rajdhani text-lg font-bold text-[#4640BF] shadow-[0_10px_25px_rgba(70,64,191,0.18)] transition-colors duration-500 hover:bg-white hover:text-[#4640BF] hover:shadow-[0_15px_35px_rgba(70,64,191,0.25)]"
            >
              Explore Our Foundation

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#4640BF] transition-transform duration-500 motion-safe:group-hover:rotate-45">
                <GoArrowUpRight className="text-xl" />
              </span>

            </motion.a>

          </motion.div>

          {/* RIGHT SIDE - ORGANIC IMAGE */}
          <motion.div
            initial={{
              opacity: 0,
              scale: reduceMotion ? 1 : 0.85,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1.1,
              ease: "easeOut",
            }}
            className="relative mx-auto h-[300px] w-full max-w-[700px] self-center sm:h-[380px] lg:col-span-6 lg:h-[420px] xl:h-[450px]"
          >

            {/* Rotating Purple Circle */}
            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion ? {} : { rotate: 360 }
              }
              transition={{
                duration: 22,
                repeat: Infinity,
                ease: "linear",
              }}
              className="pointer-events-none absolute right-[8%] top-[3%] z-20 h-20 w-20 rounded-full border-[6px] border-dashed border-[#4640BF]/60 sm:h-28 sm:w-28"
            />

            {/* Floating Plus Symbol */}
            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion
                  ? {}
                  : {
                      y: [0, -15, 0],
                      rotate: [0, 90, 0],
                    }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute left-[4%] top-[15%] z-20 text-5xl font-light text-[#4640BF]/40"
            >
              +
            </motion.div>

            {/* Floating Organic Image */}
            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : {
                      y: [0, -8, 0],
                    }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="group absolute inset-0"
            >

              <svg
                viewBox="0 0 600 500"
                className="h-full w-full drop-shadow-[0_20px_35px_rgba(32,29,88,0.15)]"
                role="img"
                aria-label="Binary Foundation CSR activity"
              >

                <defs>
                  <clipPath id={clipId}>
                    <path d={organicShape} />
                  </clipPath>
                </defs>

                {/* Purple Background Shape */}
                <path
                  d={organicShape}
                  transform="translate(14, 16)"
                  fill="#928fc5"
                  fillOpacity=".10"
                  stroke="#4640BF"
                  strokeOpacity=".25"
                  strokeWidth="1.5"
                />

                {/* Original Foundation Image */}
                <g clipPath={`url(#${clipId})`}>

                  <image
                    href={csrImage}
                    x="0"
                    y="0"
                    width="600"
                    height="500"
                    preserveAspectRatio="xMidYMid slice"
                    className="origin-center transition-transform duration-1000 ease-out motion-safe:group-hover:scale-105"
                  />

                </g>

                {/* Animated Purple Image Outline */}
                <motion.path
                  d={organicShape}
                  fill="none"
                  stroke="#4640BF"
                  strokeWidth="2.5"
                  initial={{
                    pathLength: reduceMotion ? 1 : 0,
                    opacity: 0,
                  }}
                  whileInView={{
                    pathLength: 1,
                    opacity: 1,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 2.5,
                    ease: "easeInOut",
                  }}
                />

              </svg>

            </motion.div>

            {/* Small Rotating Circle */}
            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion ? {} : { rotate: -360 }
              }
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "linear",
              }}
              className="pointer-events-none absolute bottom-[6%] left-[12%] h-12 w-12 rounded-full border-[4px] border-dotted border-[#4640BF]"
            />

            {/* Floating Gradient Bubble */}
            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion
                  ? {}
                  : {
                      y: [0, -12, 0],
                    }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute right-0 top-[52%] h-12 w-12 rounded-full bg-gradient-to-br from-[#A5A1EF] to-[#4640BF] opacity-80 shadow-xl"
            />

            {/* White Glass Floating Label */}
            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : {
                      y: [0, -7, 0],
                    }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-0 z-30 max-w-full  px-4 py-3 shadow-[0_15px_40px_rgba(32,29,88,0.12)] backdrop-blur-xl sm:px-6"
            >
            </motion.div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default CSR;