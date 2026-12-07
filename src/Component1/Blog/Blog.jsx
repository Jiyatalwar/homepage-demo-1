/* eslint-disable no-unused-vars */
import { FaRegCalendarCheck } from "react-icons/fa6";
import BlogCard from "./BlogCard";
import { GoArrowRight } from "react-icons/go";
import { PiUserCircleFill } from "react-icons/pi";

const blogThumb = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhH6vrRfFLqYyJV_YkXRdDLUKGl4toQvFcrVhQJGsafw&s";
const blogThumb2 = "https://binaryglobal.com/_next/image?url=https%3A%2F%2Fbinary-s3-bucket.s3.ap-south-1.amazonaws.com%2FbinaryUploads%2F1741848685182-picture-of-hard-drives-in-dark-room-with-blue-neon-2025-03-09-20-07-33-utc%2520Small.jpeg&w=2048&q=75";
const blogThumb3 = "https://binaryglobal.com/_next/image?url=https%3A%2F%2Fbinary-s3-bucket.s3.ap-south-1.amazonaws.com%2FbinaryUploads%2F1741848813488-scrabble-letters-with-text-data-protection-over-ye-2025-03-10-12-03-23-utc%2520Large.jpeg&w=2048&q=75";

const blogData = [
  {
    id: 1,
    blogThumb: blogThumb,
    blogDateIcon: <FaRegCalendarCheck />,
    blogDate: "24 Mar, 2024",
    blogTagIcon: <PiUserCircleFill />,
    blogTag: "Admin",
    blogUrl: "/blog_details",
    blogTitle: "Strengthening Endpoint Security for a Small Finance Bank using Sophos Endpoint Security",
    blogBtn: "Read More",
    blogBtnIcon: <GoArrowRight />,
  },
  {
    id: 2,
    blogThumb: blogThumb2,
    blogDateIcon: <FaRegCalendarCheck />,
    blogDate: "24 Mar, 2024",
    blogTagIcon: <PiUserCircleFill />,
    blogTag: "Admin",
    blogUrl: "/blog_details",
    blogTitle: "Effective Data Management for a Telecom CDN Network Using NetApp Storage Solution",
    blogBtn: "Read More",
    blogBtnIcon: <GoArrowRight />,
  },
  {
    id: 3,
    blogThumb: blogThumb3,
    blogDateIcon: <FaRegCalendarCheck />,
    blogDate: "24 Mar, 2024",
    blogTagIcon: <PiUserCircleFill />,
    blogTag: "Admin",
    blogUrl: "/blog_details",
    blogTitle: "Strengthening Endpoint Security for a Small Finance Bank using Sophos Endpoint Security",
    blogBtn: "Read More",
    blogBtnIcon: <GoArrowRight />,
  },
];

const Blog = () => {
  return (
    <section
      className="relative isolate h-[800px] overflow-visible bg-BodyBg-0 pt-10"
      style={{
        backgroundImage:
          "url('https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/d7/9c/a4/be/e2/v1_E10/E10JCZX.jpg?w=800&cf_fit=scale-down&q=85&format=auto&s=f1629f126239ed4ec6391f9f6e8d6e4ebe9acab459d9fbce534e607836d07d88')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="pointer-events-none absolute inset-0 " />
      <div className="Container relative z-10">
         <div className="mx-auto mb-5 max-w-3xl text-center sm:mb-6">
          <p className=" flex items-center justify-center gap-3 font-Rajdhani text-xs font-bold uppercase tracking-[0.24em] text-[#4640BF] sm:text-sm">
            <span className="h-px w-8 bg-[#4640BF]" />
             Success Stories
            <span className="h-px w-8 bg-[#4640BF]" />
          </p>
          <h2 className="font-Rajdhani text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-[#201D58] sm:text-[48px] lg:text-[56px]">
             Customer <span className="block text-[#4640BF]">Success Stories</span>
          </h2>
          <p className="mx-auto mt-2 max-w-2xl font-Rajdhani text-base font-medium leading-relaxed text-[#526078] sm:text-lg">
             Our clients' success is our greatest achievement - read their stories here!
          </p>
        </div>
        <div className="mt-[35px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {blogData.map(
              ({
                id,
                blogThumb,
                blogDateIcon,
                blogDate,
                blogTagIcon,
                blogTag,
                blogUrl,
                blogTitle,
                blogBtn,
                blogBtnIcon,
              }) => {
                return (
                  <div key={id}>
                    <BlogCard
                      blogThumb={blogThumb}
                      blogDateIcon={blogDateIcon}
                      blogDate={blogDate}
                      blogTagIcon={blogTagIcon}
                      blogTag={blogTag}
                      blogUrl={blogUrl}
                      blogTitle={blogTitle}
                      blogBtn={blogBtn}
                      blogBtnIcon={blogBtnIcon}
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

export default Blog;
