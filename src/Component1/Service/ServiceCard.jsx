/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";

const ServiceCard = ({
  serviceIcon,
  serviceNumber,
  serviceTitle,
  serviceDesc,
  serviceDetails = [],
  serviceUrl,
  serviceButton,
  serviceBtnIcon,
}) => {
  return (
    <div className="group relative z-10 flex h-full flex-col overflow-hidden rounded-[20px] border border-[#dbe5ef] bg-white px-7 pb-7 pt-7 shadow-[0_16px_45px_rgba(26,74,121,0.10)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-[#62bfe8]/70 hover:shadow-[0_24px_55px_rgba(26,74,121,0.16)] sm:px-8 lg:px-7 2xl:px-9">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-PrimaryColor-0 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-sky-400/10 blur-3xl transition-colors duration-500 group-hover:bg-sky-300/20" />

      <div className="relative z-10 flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#615FFF] bg-[#edf5fb]">
          <img
            src={serviceIcon}
            draggable="false"
            alt=""
            className="h-8 w-8 object-contain transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        {/* <h5 className="font-Rajdhani text-[15px] font-bold tracking-[0.18em] text-PrimaryColor-0/70">
          {serviceNumber}
        </h5> */}
      </div>

      <Link to={serviceUrl}>
        <button className="mt-6 pb-3 text-left font-Rajdhani text-[24px] font-bold leading-tight text-[#201D58] transition-colors duration-500 group-hover:text-[#4640BF] sm:text-[26px]">
          {serviceTitle}
        </button>
      </Link>
      <p className="pb-5 text-[15px] text-[#1B1B1B] font-medium">
        {serviceDesc}
      </p>
      {serviceDetails.length > 0 && (
        <ul className="mb-6 grid flex-1 content-start gap-3 border-t border-2px-[#615FFF] pt-5">
          {serviceDetails.map((detail) => (
            <li
              key={detail}
              className="flex items-start gap-3 text-[16px] leading-6 text-[#1B1B1B]"
            >
              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#201D58] shadow-[0_0_8px_rgba(12,89,219,0.28)]" />
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#4048BF] font-medium"
              >
                {detail}
              </a>
            </li>
          ))}
        </ul>
      )}
      <Link to={serviceUrl} className="mt-auto">
        <button className="flex w-full items-center justify-between border-t border-[#e4ebf2] pt-5 font-Rajdhani text-[17px] font-bold text-[#201D58]">
          <span className="transition-colors duration-500 group-hover:text-[#4640BF]">
            {serviceButton}
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4640BF] text-xl text-PrimaryColor-0 transition-all duration-500 group-hover:translate-x-1 group-hover:bg-[#4640BF] group-hover:text-white">
            {serviceBtnIcon}
          </span>
        </button>
      </Link>
    </div>
  );
};

export default ServiceCard;
