import { Link } from "react-router-dom";

const solutionData = [
  {
    title: "BFSI & E-Commerce",
    description:
      "Low-latency, RBI and SEBI-aligned security for banks, NBFCs, fintech and digital commerce.",
    image:
      "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/ea/a2/2b/5a/8c/v1_E10/E106H8WE.jpg?w=800&cf_fit=scale-down&q=85&format=auto&s=2dd49a2dedfd65438ad731d92935dd7d02a2d59699c05d841a5235ad53dce800",
  },
  {
    title: "IT / ITES",
    description:
      "Secure hybrid workplaces, collaboration and scalable data center capacity.",
    image:
      "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/b9/a4/12/24/dd/v1_E10/E107SZWS.jpg?w=800&cf_fit=scale-down&q=85&format=auto&s=287c01bcbc48f0f8adec48c55f91452de3678d5149523ec778481e4ab87472ee",
  },
  {
    title: "Global Capability Centers",
    description:
      "GCC IT infrastructure set-up, from network and security to managed operations.",
    image:
      "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/31/1c/b0/fb/f0/v1_E10/E10HKH79.jpg?w=800&cf_fit=scale-down&q=85&format=auto&s=30ce872d4befb5ee572e609262159a0da9803e17b95883346ad21e17313b4bb5",
  },
  {
    title: "Manufacturing",
    description:
      "Industrial Wi-Fi, IoT and OT security for connected, always-on plants.",
    image:
      "/binary-img/modern-technology-circuit-board-close-up-abstract-2026-09-22-21-27-25-utc.jpg",
  },
  {
    title: "Media & Entertainment",
    description:
      "High-throughput storage, HCI and secure cloud for content production and delivery.",
    image:
      "/binary-img/futuristic-computer-keyboard-and-connection-networ-2026-09-25-08-17-09-utc.jpg",
  },
  {
    title: "Oil & Gas",
    description:
      "Resilient connectivity, industrial IoT and real-time security monitoring for remote sites.",
    image:
      "/binary-img/hooded-figure-hacking-with-laptop-in-cityscape-2026-09-24-21-08-57-utc.jpg",
  },
  {
    title: "Service Providers",
    description:
      "Carrier-grade networking, multi-cloud management and 24×7 security for ISPs, CDNs and telecom.",
    image:
      "/binary-img/connected-world-global-network-technology-data-2026-09-24-21-16-28-utc.jpg",
  },
  {
    title: "Healthcare & Education",
    description:
      "Secure campus networks and data protection for patient, student and research records.",
    image:
      "/binary-img/focused-young-woman-working-at-tech-command-center-2026-09-25-05-49-44-utc.jpg",
  },
];

const Solution = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#f4f7fb] pt-[30px] pb-16 sm:pb-20 lg:pb-24">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#615fff]/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-sky-400/[0.08] blur-3xl" />

      <div className="Container relative z-10">
        <div className="mx-auto mb-5 max-w-3xl text-center sm:mb-6">
          <p className=" flex items-center justify-center gap-3 font-Rajdhani text-xs font-bold uppercase tracking-[0.24em] text-[#4640BF] sm:text-sm">
            <span className="h-px w-8 bg-[#4640BF]" />
            Industries We Serve
            <span className="h-px w-8 bg-[#4640BF]" />
          </p>
          <h2 className="font-Rajdhani text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#201D58] sm:text-[48px] lg:text-[56px]">
            Built around your
            <span className="block text-[#4640BF]">industry. Ready for what’s next.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-Rajdhani text-base font-medium leading-relaxed text-[#526078] sm:text-lg">
            Tailored technology shaped around the regulations, risks and
            workloads of each sector, from infrastructure design to managed
            operations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {solutionData.map((solution) => (
            <Link
              to="/service_details"
              key={solution.title}
              className="group relative flex min-h-[320px] flex-col overflow-hidden rounded-xl border border-white/30 bg-[#071b35] p-6 text-white shadow-[0_12px_30px_rgba(32,29,88,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(32,29,88,0.2)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#615fff]/40 sm:min-h-[350px] sm:p-7"
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(3, 10, 25, 0.62) 0%, rgba(3, 10, 25, 0.18) 46%, rgba(3, 10, 25, 0.94) 100%), url("${solution.image}")`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061426]/20 via-transparent to-white/[0.04] opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
              <h3 className="relative z-10 max-w-[16rem] font-Rajdhani text-[23px] font-bold leading-[1.08] text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.55)] sm:text-[27px]">
                {solution.title}
              </h3>
              <div className="relative z-10 mt-auto translate-y-2 opacity-100 transition-all duration-300 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
                <p className="mb-5 font-Rajdhani text-[16px] font-medium leading-[1.55] text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
                  {solution.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solution;
