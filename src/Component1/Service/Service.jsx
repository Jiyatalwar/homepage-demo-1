/* eslint-disable no-unused-vars */
import { useState } from "react";
import serviceIcon from "/images/service-1.png";
import serviceIcon2 from "/images/service-2.png";
import serviceIcon3 from "/images/service-3.png";
import serviceIcon4 from "/images/service-4.png";
import serviceIcon5 from "/images/service-5.png";
import serviceIcon6 from "/images/service-6.png";
import ServiceCard from "./ServiceCard";
import { HiMiniArrowLongRight } from "react-icons/hi2";

const ServiceData = [
  {
    id: 1,
    serviceIcon: serviceIcon,
    serviceNumber: "01",
    serviceTitle: "Smart Infrastructure",
    serviceDesc:
      "Campus, branch and WAN networking that is AI-driven, secure and ready for scale.",
    serviceDetails: [
      "Enterprise Wi-Fi 6E / Wi-Fi 7 & SD-WAN",
      "Network as a Service (NaaS)",
      "Data center & hybrid infrastructure build",
      "Unified communications & collaboration",
      "Industrial & enterprise IoT",
    ],
    serviceUrl: "/service_details",
    serviceButton: "Explore Smart Infrastructure",
    serviceBtnIcon: <HiMiniArrowLongRight />,
  },
  {
    id: 2,
    serviceIcon: serviceIcon2,
    serviceNumber: "02",
    serviceTitle: "Cyber Defense",
    serviceDesc:
      "Zero trust security from endpoint to cloud, monitored around the clock.",
    serviceDetails: [
      "Next-gen firewall (NGFW) & network security",
      "Endpoint security: EDR, XDR and MDR",
      "SASE, SSE & zero trust network access",
      "Data loss prevention (DLP) & encryption",
      "Application & API security, 24×7 SOC",
    ],
    serviceUrl: "/service_details",
    serviceButton: "Explore Cyber Defense",
    serviceBtnIcon: <HiMiniArrowLongRight />,
  },
  {
    id: 3,
    serviceIcon: serviceIcon3,
    serviceNumber: "03",
    serviceTitle: "Data Management",
    serviceDesc:
      "Resilient storage and compute for AI-ready, always-on workloads.",
    serviceDetails: [
      "Enterprise storage & compute",
      "Hyper-converged infrastructure (HCI)",
      "Private & hybrid cloud platforms",
      "Data backup, cyber recovery & ransomware protection",
      "AI infrastructure",
    ],
    serviceUrl: "/service_details",
    serviceButton: "Explore Data Management",
    serviceBtnIcon: <HiMiniArrowLongRight />,
  },
  {
    id: 4,
    serviceIcon: serviceIcon4,
    serviceNumber: "04",
    serviceTitle: "Cloud Solutions",
    serviceDesc:
      "Public, private, hybrid and multi-cloud: adopted, migrated and optimised.",
    serviceDetails: [
      "Cloud consulting & migration assessment",
      "Cloud cost optimisation & FinOps",
      "Cloud adoption lifecycle & DevOps",
      "Cloud data protection",
      "Cloud managed services",
    ],
    serviceUrl: "/service_details",
    serviceButton: "Explore Cloud Solutions",
    serviceBtnIcon: <HiMiniArrowLongRight />,
  },
  {
    id: 5,
    serviceIcon: serviceIcon5,
    serviceNumber: "05",
    serviceTitle: "Managed IT Services",
    serviceDesc:
      "Predictable operations with uptime SLAs, named engineers and monthly reporting.",
    serviceDetails: [
      "Managed NOC & managed SOC",
      "Device as a Service (DaaS)",
      "Enterprise maintenance, AMC & TAC support",
      "Technology staffing",
      "Observability & proactive monitoring",
    ],
    serviceUrl: "/service_details",
    serviceButton: "Explore Managed Services",
    serviceBtnIcon: <HiMiniArrowLongRight />,
  },
  {
    id: 6,
    serviceIcon: serviceIcon6,
    serviceNumber: "06",
    serviceTitle: "Application Services",
    serviceDesc:
      "Data, AI and automation that turn infrastructure into business outcomes.",
    serviceDetails: [
      "Data analytics",
      "AI solutions & automated machine learning",
      "Robotic process automation (RPA)",
      "Application advisory & modernisation",
    ],
    serviceUrl: "/service_details",
    serviceButton: "Explore Application Services",
    serviceBtnIcon: <HiMiniArrowLongRight />,
  },
];

/* 3D Interactive Tilt & Specular Glare Wrapper */
const Card3DWrapper = ({ children }) => {
  const [transformStyle, setTransformStyle] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  );
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8; // Max 8deg tilt
    const rotateY = ((x - centerX) / centerX) * 8;

    setTransformStyle(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.03, 1.03, 1.03)`
    );
    setGlarePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setTransformStyle(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    );
    setGlarePosition((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transformStyle,
        transformStyle: "preserve-3d",
      }}
      className="relative h-full rounded-2xl transition-transform duration-200 ease-out will-change-transform group"
    >
      {/* 3D Outer Neon Rim Glow */}
      <div
        className="pointer-events-none absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(53,101,173,0.8), rgba(56,189,248,0.4), rgba(53,101,173,0.1))",
          filter: "blur(6px)",
        }}
      />

      {/* Dynamic Mouse-Following Specular Highlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl z-30 transition-opacity duration-300"
        style={{
          opacity: glarePosition.opacity,
          background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255, 255, 255, 0.16), transparent 60%)`,
        }}
      />

      {/* Elevated 3D Card Content */}
      <div
        style={{ transform: "translateZ(20px)" }}
        className="relative z-10 h-full rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-md"
      >
        {children}
      </div>
    </div>
  );
};

const Service = () => {
  return (
    <section
      className="relative isolate overflow-hidden bg-[#061426] pt-[20px] pb-[10px]"
      style={{
        perspective: "1400px",
        backgroundImage:
          "url('https://img.magnific.com/free-photo/tech-support-oversees-ai-neural-network_482257-75857.jpg?semt=ais_hybrid&w=740&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 82% 12%, rgba(64,177,255,0.10), transparent 28%), radial-gradient(circle at 12% 78%, rgba(18,89,183,0.12), transparent 32%), linear-gradient(135deg, rgba(6, 20, 38, 0.47) 0%, rgba(10, 30, 56, 0.53) 58%, rgba(7, 20, 38, 0.53) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(138,203,255,0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(138,203,255,0.28) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 25%, black 82%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 25%, black 82%, transparent 100%)",
        }}
      />
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full border border-sky-300/10 z-[1]" />
      <div className="pointer-events-none absolute -left-16 top-36 h-48 w-48 rounded-full border border-sky-300/10 z-[1]" />
      <div className="pointer-events-none absolute right-[-140px] bottom-[-180px] h-[420px] w-[420px] rounded-full border border-sky-300/10 z-[1]" />

      <div className="Container relative z-20">
        <div className="border-b border-white/10 pb-5">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#f3f2fc]" />
              <h3 className="font-Rajdhani text-sm font-bold uppercase tracking-[0.32em] text-[#f3f2fc]">
                Our solutions
              </h3>
            </div>
          <h1
            className="mt-[5px] mb-[2px] text-center font-Rajdhani text-[38px] font-bold leading-[1.02] tracking-[-0.02em] text-white sm:text-[52px] lg:text-[64px]"
            style={{
              textShadow: "0 12px 35px rgba(0, 0, 0, 0.35)",
            }}
          >
            Six practices. One
            <span className="block text-[#f3f2fc]">converged secure stack.</span>
          </h1>
          </div>
        </div>

        {/* 3D Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] mt-[30px]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {ServiceData.map(
            ({
              id,
              serviceIcon,
              serviceNumber,
              serviceTitle,
              serviceDesc,
              serviceDetails,
              serviceUrl,
              serviceButton,
              serviceBtnIcon,
            }) => {
              return (
                <Card3DWrapper key={id}>
                  <ServiceCard
                    serviceIcon={serviceIcon}
                    serviceNumber={serviceNumber}
                    serviceTitle={serviceTitle}
                    serviceDesc={serviceDesc}
                    serviceDetails={serviceDetails}
                    serviceUrl={serviceUrl}
                    serviceButton={serviceButton}
                    serviceBtnIcon={serviceBtnIcon}
                  />
                </Card3DWrapper>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
};

export default Service;