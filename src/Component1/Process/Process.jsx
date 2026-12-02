// /* eslint-disable no-unused-vars */
// import processImg from "/images/process-1.png";
// import processImg2 from "/images/process-2.png";
// import processImg3 from "/images/process-3.png";
// import boxShape from "/images/porcess-shape1.png";
// import boxShape2 from "/images/porcess-shape2.png";
// import ProcessCard from "./ProcessCard";

// const processData = [
//   {
//     id: 1,
//     processImg: processImg,
//     processUrl: "https://elements-resized.envatousercontent.com/envato-dam-assets-production/portfolio-manager/66116882-3ec1-4d47-9b83-9c1e242f99a7/a65fdded-f2d0-44fd-a0cf-8228f0efe144/DCP03594.jpg?w=800&cf_fit=scale-down&q=85&format=auto&s=efbbecfe9fada96221e0ae1d917a7875556e285a84619dde21b3262806e8a79c",
//     boxNumber1: "01",
//     boxShape: boxShape,
//     processTitle: "Discover",
//     processDesc:
//       "Infrastructure, security posture and cloud-readiness assessment",
//   },

//   {
//     id: 2,
//     processImg: processImg2,
//     processUrl: "/",
//     boxNumber1: "02",
//     boxShape: boxShape2,
//     processTitle: "Architect",
//     processDesc:
//       "Outcome-led architecture with security built in by design",
//   },
//   {
//     id: 3,
//     processImg: processImg3,
//     processUrl: "/",
//     boxNumber1: "03",
//     boxShape: boxShape,
//     processTitle: "Deploy",
//     processDesc:
//       "End-to-end system integration across network, compute, storage and cloud",
//   },
//   {
//     id: 4,
//     processImg: processImg3,
//     processUrl: "/",
//     boxNumber1: "04",
//     processTitle: "Operate & Protect",
//     processDesc:
//       "24×7 managed NOC and SOC from India, with SLAs, named engineers and monthly reporting",
//   },
// ];

// const Process = () => {
//   return (
//     <section className="pb-10 relative  z-10 ">
//       <div className="Container">
//          <div className="mx-auto mb-5 max-w-3xl text-center sm:mb-6">
//           <p className=" flex items-center justify-center gap-3 font-Rajdhani text-xs font-bold uppercase tracking-[0.24em] text-[#4640BF] sm:text-sm">
//            <span className="h-px w-8 bg-[#4640BF] mt-20" />
//             THE BINARY GLOBAL OPERATING MODEL
//             <span className="h-px w-8 bg-[#4640BF]" />
//           </p>
//           <h2 className="font-Rajdhani text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#201D58] sm:text-[48px] lg:text-[56px]">
//             We Follow the Easy Working Steps
//           </h2>
//           {/* <p className="mx-auto mt-5 max-w-2xl font-Rajdhani text-base font-medium leading-relaxed text-[#526078] sm:text-lg">
//             Tailored technology shaped around the regulations, risks and
//             workloads of each sector, from infrastructure design to managed
//             operations.
//           </p> */}
//         </div>
//         {/* <div className="text-center">
//           <h5 className="font-Rajdhani text-lg font-semibold text-white">
//            THE BINARY GLOBAL OPERATING MODEL
//           </h5>
//           <h1 className="font-Rajdhani font-bold text-xl leading-7 sm:text-[34px] sm:leading-[44px] md:text-[44px] md:leading-[54px] lg:text-[32px] lg:leading-[42px] xl:text-[36px] xl:leading-[46px] 2xl:text-[42px] 2xl:leading-[52px] text-white mt-[18px]">
//            We Follow the Easy Working Steps
//           </h1>
//         </div> */}
//         <div className="pb-16 mt-[60px] text-[#4640BF]">
//           <div className="grid grid-cols-1 items-stretch md:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10 ">
//             {processData.map(
//               ({
//                 id,
//                 processImg,
//                 processUrl,
//                 boxNumber1,
//                 processTitle,
//                 boxShape,
//                 processDesc,
//               }) => {
//                 return (
//                   <div key={id}>
//                     <ProcessCard
//                       processImg={processImg}
//                       processUrl={processUrl}
//                       boxNumber1={boxNumber1}
//                       boxShape={boxShape}
//                       processTitle={processTitle}
//                       processDesc={processDesc}
//                     />
//                   </div>
//                 );
//               }
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Process;
/* eslint-disable no-unused-vars */
import processImg from "/images/process-1.png";
import processImg2 from "/images/process-2.png";
import processImg3 from "/images/process-3.png";
import boxShape from "/images/porcess-shape1.png";
import boxShape2 from "/images/porcess-shape2.png";
import ProcessCard from "./ProcessCard";

const processData = [
  {
    id: 1,
    processImg: "https://elements-resized.envatousercontent.com/envato-dam-assets-production/1c473d3e-5945-4932-babb-25e1dcd338de/a37ca5b2-6742-4f8d-ba03-94296c0a966a.jpg?w=800&cf_fit=scale-down&q=85&format=auto&s=494766d33cac8cd06a7a338ae7c1c498e8ddeedc9cf80639d0418a3a7cf399e6", // Yahan apni image URL ya import rakhein
    processUrl: "/",
    boxNumber1: "01",
    boxShape: boxShape,
    processTitle: "Discover",
    processDesc:
      "Infrastructure, security posture and cloud-readiness assessment",
  },
  {
    id: 2,
    processImg: "https://elements-resized.envatousercontent.com/envato-dam-assets-production/bf1c8381-32aa-4189-aaf6-1c4bd8917591/8a76bc26-819f-472b-8a10-51a0f85fee2a.jpg?w=800&cf_fit=scale-down&q=85&format=auto&s=787ee37a41cdc2faa516321b9f547c84e6369198a69cb2cf99e262e4a661bc87", // Yahan apni image URL ya import rakhein
    processUrl: "/",
    boxNumber1: "02",
    boxShape: boxShape2,
    processTitle: "Architect",
    processDesc:
      "Outcome-led architecture with security built in by design",
  },
  {
    id: 3,
    processImg: "https://elements-resized.envatousercontent.com/envato-dam-assets-production/bf1c8381-32aa-4189-aaf6-1c4bd8917591/3ec4c605-ae1f-4833-b8a2-14b89afd67fe.jpg?w=800&cf_fit=scale-down&q=85&format=auto&s=c1622ca7d5003140cf3e4e7de15256d68b39ee0a1aeb75aac3a9e81dafefac81", // Yahan apni image URL ya import rakhein
    processUrl: "/",
    boxNumber1: "03",
    boxShape: boxShape,
    processTitle: "Deploy",
    processDesc:
      "End-to-end system integration across network, compute, storage and cloud",
  },
  {
    id: 4,
    processImg:"https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/83/fc/af/80/a9/v1_E10/E1049QYJ.jpg?w=800&cf_fit=scale-down&q=85&format=auto&s=f88690bfa74cb2a4c72d5b35158073af47a088f0fd07a7fb201c90e5c745ccb7", // Yahan apni image URL ya import rakhein
    processUrl: "/",
    boxNumber1: "04",
    boxShape:null,
    processTitle: "Operate & Protect",
    processDesc:
      "24×7 managed NOC and SOC from India, with SLAs, named engineers and monthly reporting",
  },
];

const Process = () => {
  return (
    <section className="pb-10 relative z-10">
      <div className="Container">
        <div className="mx-auto mb-5 max-w-3xl text-center sm:mb-6">
          <p className="flex items-center mt-10 justify-center gap-3 font-Rajdhani text-xs font-bold uppercase tracking-[0.24em] text-[#4640BF] sm:text-sm">
            {/* <span className="h-px w-8 bg-[#4640BF] mt-20" /> */}
            THE BINARY GLOBAL OPERATING MODEL
            {/* <span className="h-px w-8 bg-[#4640BF]" /> */}
          </p>
          
          <h2 className="font-Rajdhani text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#201D58] sm:text-[48px] lg:text-[56px]">
            We Follow the Easy Working Steps
          </h2>
        </div>

        <div className="pb-16 mt-[60px] text-[#4640BF]">
          <div className="grid grid-cols-1 items-stretch md:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10">
            {processData.map(
              ({
                id,
                processImg,
                processUrl,
                boxNumber1,
                processTitle,
                boxShape,
                processDesc,
              }) => {
                return (
                  <div key={id}>
                    <ProcessCard
                      processImg={processImg}
                      processUrl={processUrl}
                      boxNumber1={boxNumber1}
                      boxShape={boxShape}
                      processTitle={processTitle}
                      processDesc={processDesc}
                    />
                  </div>
                );
              }
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
