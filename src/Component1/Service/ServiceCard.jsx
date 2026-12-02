/* eslint-disable react/prop-types */

import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ServiceCard = ({
  serviceNumber,
  serviceTitle,
  serviceImage,
  serviceDesc,
  serviceDetails = [],
  serviceUrl,
  serviceButton,
  index = 0,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.6,
        delay: (index % 4) * 0.1,
      }}
      className="group relative isolate min-h-[430px] overflow-hidden bg-[#101D2D] xl:h-[460px] xl:min-h-0"
    >

      {/* Background Image */}
      <img
        src={serviceImage}
        alt={serviceTitle}
        loading="lazy"
        draggable="false"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
      />

      {/* Default Dark Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,12,22,0.20) 0%, rgba(5,12,22,0.45) 35%, rgba(5,12,22,0.96) 100%)",
        }}
      />

      {/* Blue Hover Overlay */}
      <div
        className="absolute inset-0 opacity-100 transition-opacity duration-500 xl:opacity-0 xl:group-hover:opacity-100 xl:group-focus-within:opacity-100"
        style={{
          background:
            "linear-gradient(145deg, rgba(16,38,65,0.96), rgba(53,95,145,0.94))",
        }}
      />

      {/* Card Content */}
      <div className="relative z-10 flex min-h-[430px] flex-col p-6 transition-transform duration-300 ease-out group-hover:scale-[1.03] group-focus-within:scale-[1.03] xl:h-full xl:min-h-0 2xl:p-7">

        {/* Card Number */}
        <div className="flex justify-end">
          <span className="font-Rajdhani text-[20px] font-bold tracking-[0.15em] text-white/80">
            {serviceNumber}
          </span>
        </div>

        {/* Main Content */}
        <div className="mt-auto pt-6">

          <Link
            to={serviceUrl}
            className="inline-block"
          >
            <h3 className="font-Rajdhani text-[30px] font-bold leading-tight text-white">
              {serviceTitle}
            </h3>
          </Link>

          <p className="mt-3 text-[14px] font-medium leading-relaxed text-white/85">
            {serviceDesc}
          </p>

          {/* Expandable Service Details */}
          <div className="grid grid-rows-[1fr] opacity-100 transition-opacity duration-300 xl:invisible xl:opacity-0 xl:group-hover:visible xl:group-hover:opacity-100 xl:group-focus-within:visible xl:group-focus-within:opacity-100">

            <div className="overflow-hidden">

              <ul className="mt-4 space-y-2 border-t border-white/25 pt-4">

                {serviceDetails.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-white/90"
                  >
                    <span className="mt-[7px] h-[5px] w-[5px] shrink-0 bg-[#8EC5FC]" />

                    <Link
                      to={serviceUrl}
                      className="transition-colors hover:text-white focus-visible:underline"
                    >
                      {detail}
                    </Link>
                  </li>
                ))}

              </ul>
            </div>
          </div>

          {/* Explore Button */}
          <Link
            to={serviceUrl}
            className="mt-5 flex items-center border-t border-white/25 pt-4"
          >
            <span className="font-Rajdhani text-[16px] font-bold text-white">
              {serviceButton}
            </span>
          </Link>

        </div>
      </div>

      {/* Animated Bottom Border */}
      <div className="absolute bottom-0 left-0 z-20 h-[3px] w-0 bg-[#8EC5FC] transition-all duration-700 group-hover:w-full" />

    </motion.article>
  );
};

export default ServiceCard;