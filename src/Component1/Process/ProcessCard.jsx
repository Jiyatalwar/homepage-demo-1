/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";

const ProcessCard = ({
  processImg,
  processUrl,
  boxNumber1,
  processTitle,
  boxShape,
  processDesc,
}) => {
  return (
    <div className="group relative h-full text-center">
      <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03] group-focus-within:scale-[1.03]">
        <div className="inline-block m-auto relative z-10 before:absolute before:-top-[13px] before:-left-[13px] before:w-[242px] before:h-[242px] before:border-[2px] before:border-dashed before:border-PrimaryColor-0 before:rounded-full before:animate-rotate">
          <Link
            to={processUrl}
            aria-label={`View ${processTitle}`}
            className="block w-[216px] h-[216px] rounded-full overflow-hidden mx-auto"
          >
            <img
              src={processImg}
              draggable="false"
              alt={processTitle}
              className="w-full h-full object-cover rounded-full"
            />
          </Link>
          {boxShape && (
            <img
              src={boxShape}
              draggable="false"
              alt=""
              className="absolute top-1/2 z-20 hidden h-10 w-20 -translate-y-1/2 -right-[48px] object-contain xl:block 2xl:-right-[62px]"
            />
          )}
        </div>
        <h5 className="font-Rajdhani font-bold text-[#201D58] text-3xl mt-9 mb-4">
          {processTitle}
        </h5>
        <p className="font-Nunito text-[#526078] sm:w-2/3 md:w-full 2xl:w-3/4 mx-auto">
          {processDesc}
        </p>
      </div>
    </div>
  );
};

export default ProcessCard;