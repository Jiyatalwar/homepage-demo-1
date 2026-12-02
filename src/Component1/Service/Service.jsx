import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiMiniArrowLongRight } from "react-icons/hi2";

import ServiceCard from "./ServiceCard";

const ServiceData = [
  {
    id: 1,
    serviceNumber: "01",
    serviceTitle: "Smart Infrastructure",
    serviceImage:
      "https://elements-resized.envatousercontent.com/envato-dam-assets-production/bf1c8381-32aa-4189-aaf6-1c4bd8917591/30221b54-365e-4008-8fcb-8dfeb9f96a1a.jpg?w=800&cf_fit=scale-down&q=85&format=auto&s=c17ea6c1d5c28036a175ac76d2b25163cae7b6b4f8807f37a76582c972abfc70",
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
  },
  {
    id: 2,
    serviceNumber: "02",
    serviceTitle: "Cyber Defense",
    serviceImage:
      "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/9d/64/b7/fb/fa/v1_E11/E114IZYU.jpg?w=800&cf_fit=scale-down&q=85&format=auto&s=5d7f7a11fecc5799328e3543f7637bc1bee4bd22e31716709bbaba57f6b192da",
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
  },
  {
    id: 3,
    serviceNumber: "03",
    serviceTitle: "Data Management",
    serviceImage:
      "https://elements-resized.envatousercontent.com/envato-dam-assets-production/portfolio-manager/66116882-3ec1-4d47-9b83-9c1e242f99a7/7a9d876a-b6ac-4b7b-8fb0-5492eef4082f/DSC07891.jpg?w=800&cf_fit=scale-down&q=85&format=auto&s=58b2ef14ee1a76995cd42270ef2383844d20bd99e14c12188ec48e9c4889c3ae",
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
  },
  {
    id: 4,
    serviceNumber: "04",
    serviceTitle: "Cloud Solutions",
    serviceImage:
      "https://elements-resized.envatousercontent.com/envato-dam-assets-production/bf1c8381-32aa-4189-aaf6-1c4bd8917591/d3284812-d64a-4bdd-a6c8-6bf225da662f.jpg?w=800&cf_fit=scale-down&q=85&format=auto&s=e134857a1554d8a1db975d7d19cbc86c1eaa13a635c6e72e9ac402cc770ea5f6",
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
  },
  {
    id: 5,
    serviceNumber: "05",
    serviceTitle: "Managed IT Services",
    serviceImage:
      "https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/45/4b/02/7a/75/v1_E10/E107XT6K.JPG?w=800&cf_fit=scale-down&q=85&format=auto&s=a571846b9b3a7764042d2de468fee5b228b3147544162dfe28cc2fc78333eec1",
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
  },
  {
    id: 6,
    serviceNumber: "06",
    serviceTitle: "Application Services",
    serviceImage:
      "https://elements-resized.envatousercontent.com/envato-dam-assets-production/d587a170-68d2-421c-8f09-702a4d1c8052/3febe5d3-ca67-4233-a05a-9dc7d15c4cd7.jpg?w=800&cf_fit=scale-down&q=85&format=auto&s=4834ea6aefc3db83a7ca85653eb8d33e0a8354d8892801f02bd815b638c3125d",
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
  },
];

const Service = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#F4F7FB] py-[20px]">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#5A90C9]/10 blur-[150px]" />

      <div className="Container relative z-10">

        <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2 xl:grid-cols-4">

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center py-8 sm:col-span-2 xl:col-span-3 xl:px-8"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#5A90C9]" />

              <span className="font-Rajdhani text-sm font-bold uppercase tracking-[0.3em] text-[#0C59DB]">
                Our Solutions
              </span>
            </div>

            <h2 className="font-Rajdhani text-[42px] font-bold leading-[0.98] tracking-tight text-[#201D58] sm:text-[54px] xl:text-[64px]">
              Six practices.
              <span className="block xl:whitespace-nowrap">
                One converged <span className="text-[#5A90C9]">secure stack.</span>
              </span>
            </h2>
          </motion.div>

          {/* Blue Introduction Block */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex min-h-[300px] flex-col justify-between overflow-hidden p-7"
            style={{
              background:
                "linear-gradient(135deg, #355F91, #5A90C9)",
            }}
          >
            {/* Decorative Circles */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/20" />
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/20" />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "linear",
              }}
              aria-hidden="true"
              className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/40"
            >
              <div className="h-9 w-9 rounded-full border-2 border-dashed border-white" />
            </motion.div>

            <div className="relative z-10 mt-8">
              <h3 className="mb-3 font-Rajdhani text-[28px] font-bold leading-tight text-white">
                Connected by technology.
              </h3>

              <p className="text-[15px] leading-relaxed text-white/90">
                Integrated solutions designed to secure,
                simplify and transform your enterprise.
              </p>
            </div>
          </motion.div>

          {/* All Six Service Cards */}
          {ServiceData.map((service, index) => (
            <ServiceCard
              key={service.id}
              {...service}
              index={index}
            />
          ))}

          {/* Bottom Blue Content Block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex min-h-[300px] flex-col justify-center overflow-hidden p-8 sm:col-span-2 lg:p-12"
            style={{
              background:
                "linear-gradient(135deg, #355F91 0%, #5A90C9 100%)",
            }}
          >
            <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full border border-white/20" />

            <span className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-white/80">
              Built for your business
            </span>

            <h3 className="relative font-Rajdhani text-[34px] font-bold leading-tight text-white lg:text-[44px]">
              Technology that
              <br />
              works together.
            </h3>

            <p className="relative mt-4 max-w-lg text-[16px] leading-relaxed text-white/90">
              From smart infrastructure and cyber defense
              to cloud, data and AI, we bring technology
              together to deliver meaningful business
              outcomes.
            </p>

            <Link
              to="/service_details"
              className="group relative mt-7 flex w-fit items-center gap-4 border-b border-white/50 pb-2 font-Rajdhani text-lg font-bold text-white"
            >
              Explore our solutions

              <HiMiniArrowLongRight className="text-2xl transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Service;