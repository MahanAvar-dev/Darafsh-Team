import React, { lazy, Suspense } from "react";

const CursorGrid = lazy(() => import("./carsolcardsback"));

import {
  FaStar,
  FaBolt,
  FaHeart,
  FaHeadset,
  FaCog,
  FaLaptopCode,
} from "react-icons/fa";
import resImage from "../img/res.webp";
import gameImage from "../img/game.webp";
import iranImage from "../img/irankhodro.webp";
import ilia from "../img/ilia.webp";
import mahan from "../img/mahan.webp";
import amir from "../img/amir.webp";
import mehrshad from "../img/mehrshad.webp";
import arash from "../img/arash.webp";
const KnowledgeConvergence = lazy(
  () => import("../components/lightswind/knowledge-convergence"),
);
const TeamCarousel = lazy(
  () => import("../components/lightswind/team-carousel"),
);
const SlidingCards = lazy(
  () => import("../components/lightswind/sliding-cards"),
);
const InteractiveGradient = lazy(
  () => import("../components/lightswind/interactive-gradient-card"),
);

const teamMembers = [
  {
    id: "1",
    name: "ایلیا",
    role: "توسعه‌دهنده ارشد فرانت‌اند",
    image: ilia,
    bio: "متخصص توسعه وب‌سایت‌های سه‌بعدی و تعاملی با رویکردی خلاقانه و نوآورانه",
    skills: ["React.js", "Three.js", "Tailwind CSS", "JavaScript"],
  },
  {
    id: "2",
    name: "امیر علی",
    role: "توسعه‌دهنده فرانت‌اند",
    image: amir,
    bio: "طراح و توسعه‌دهنده وب‌سایت‌های شرکتی با تجربه در پروژه‌های سازمانی و حرفه‌ای",
    skills: ["React.js", "Bootstrap", "JavaScript", "HTML/CSS"],
  },
  {
    id: "3",
    name: "مهرشاد",
    role: "برنامه‌نویس ارشد",
    image: mehrshad,
    bio: "برنامه‌نویس دقیق و متمرکز با تخصص در پروژه‌های پیچیده و کدنویسی باکیفیت",
    skills: ["React.js", "JavaScript", "Tailwind CSS", "CSS"],
  },
  {
    id: "4",
    name: "ارش",
    role: "کارشناس امنیت وب",
    image: arash,
    bio: "متخصص امنیت اطلاعات و تست نفوذ با دانش عمیق در برنامه‌نویسی امن و ایمن‌سازی وب‌سایت‌ها",
    skills: ["React.js", "JavaScript", "امنیت", "تست نفوذ"],
  },
  {
    id: "5",
    name: "ماهان",
    role: "کارشناس امنیت وب",
    image: mahan,
    bio: "متخصص امنیت اطلاعات و تست نفوذ با دانش عمیق در برنامه‌نویسی امن و ایمن‌سازی وب‌سایت‌ها",
    skills: ["React.js", "JavaScript", "امنیت", "تست نفوذ"],
  },
];
const cardItems = [
  {
    id: 1,
    title: "نمونه کار رستوران",
    description:
      "این نمونه کار با HTML، CSS و Bootstrap ساخته شده و یکی از محبوب‌ترین پروژه‌های ماست.",

    image: resImage,

    tags: ["HTML", "CSS", "Bootstrap", "Responsive"],

    button: "مشاهده پروژه",

    link: "/src/resturant.ir/index.html",

    bgClass: "bg-[#10281E]",
  },

  {
    id: 2,
    title: "نمونه کار دانلود بازی",
    description: "یک  سایت انلاین برای بازی و دانلود بازی های با کیفیت برای pc",

    image: gameImage,

    tags: ["html", "css", "bootstrap"],

    button: "مشاهده پروژه",
    link: "/src/game store/index.html",

    bgClass: "bg-[#10281E]",
  },

  {
    id: 3,
    title: "نمونه کار ایران خودرو",
    description:
      "طراحی سایت شرکتی برای معرفی محصولات، خدمات و اخبار شرکت ایران خودرو.",

    image: iranImage,

    tags: ["React", "JavaScript", "Corporate"],

    button: "مشاهده پروژه",

    link: "/src/emtehansevom/index.html",

    bgClass: "bg-[#10281E]",
  },
];
function Homepage() {
  return (
    <>
      <h2 className="rahkar">راهکار های تخصصی برای کسب و کار شما</h2>
      <div className="content1">
        <Suspense fallback={null}>
          <InteractiveGradient
            className="cards1"
            color="#1890ff"
            glowColor="#064e3b"
            followMouse={true}
            hoverOnly={false}
            intensity={100}
            backgroundColor="#087423"
            width="20rem"
            height="20rem"
            borderRadius="1rem"
          >
            <div className="cards2">
              <FaHeadset className="w-12 h-12 text-green-400" />
              <h3 className="text-xl font-bold mt-4 text-emerald-100">
                پشتیبانی و نگهداری
              </h3>

              <p className="text-sm text-emerald-300">پشتیبانی ۲۴ ساعته</p>

              <p className="text-sm text-emerald-200/70 mt-3 leading-relaxed">
                با تحلیل نیازهای کسب‌وکار، بهترین راهکارهای نرم‌افزاری و دیجیتال
                را ارائه می‌دهیم...
              </p>

              <p className="text-emerald-400 hover:text-emerald-300 cursor-pointer mt-4">
                بیشتر بدانید →
              </p>
            </div>
          </InteractiveGradient>

          <InteractiveGradient
            className="cards1"
            color="#1890ff"
            glowColor="#064e3b"
            followMouse={true}
            hoverOnly={false}
            intensity={100}
            backgroundColor="#3f3077 "
            width="20rem"
            height="20rem"
            borderRadius="1rem"
          >
            <div className="cards2">
              <FaCog className="w-12 h-12 text-purple-400" />
              <h3 className="text-xl font-bold mt-4 text-purple-100">
                مشاوره رایگان و راهکار
              </h3>

              <p className="text-sm text-purple-300">مشاوره سودمند</p>

              <p className="text-sm text-purple-200/70 mt-3 leading-relaxed">
                با تحلیل نیازهای کسب‌وکار، بهترین راهکارهای نرم‌افزاری و دیجیتال
                را ارائه می‌دهیم...
              </p>

              <p className="text-purple-400 hover:text-purple-300 cursor-pointer mt-4">
                بیشتر بدانید →
              </p>
            </div>
          </InteractiveGradient>
          <InteractiveGradient
            className="cards1"
            color="#1890ff"
            glowColor="#064e3b"
            followMouse={true}
            hoverOnly={false}
            intensity={100}
            backgroundColor="#240886 "
            width="20rem"
            height="20rem"
            borderRadius="1rem"
          >
            <div className="cards2">
              <FaLaptopCode className="w-15 pt-5 h-15 text-blue-600" />
              <h3 className="text-xl font-bold mt-4 text-blue-100">توسعه وب</h3>

              <p className="text-sm text-blue-300">
                توسعه وب با بهترین کیفیت و امنیت
              </p>

              <p className="text-sm text-blue-200/70 mt-3 leading-relaxed">
                وب‌سایت‌های مدرن، سریع و کاملاً واکنش‌گرا با جدیدترین فناوری‌های
                روز دنیا طراحی و توسعه می‌دهیم...
              </p>

              <p className="text-blue-400 hover:text-blue-300 cursor-pointer mt-4">
                بیشتر بدانید →
              </p>
            </div>
          </InteractiveGradient>
        </Suspense>
      </div>
      <h2 className="mojarab">اعضای تیم مجرب ما </h2>
      <div className="team">
        <Suspense fallback={null}>
          <TeamCarousel
            members={teamMembers}
            title="تیم ما"
            infoTextColor="#10b981"
            onMemberChange={(member, index) => {
              console.log("Active member:", member.name);
            }}
          />
        </Suspense>
      </div>
      <h2 className="nemone">نمونه کار های ما</h2>
      <div>
        <div>
            <Suspense fallback={null}><CursorGrid
            cellSize={80}
            color="#087423"
            radius={200}
            falloff="smooth"
            holdTime={500}
            fadeDuration={1000}
            lineWidth={2}
            maxOpacity={0.8}
            fillOpacity={0.1}
            gridOpacity={0.05}
            cellRadius={8}
            clickPulse={true}
            pulseSpeed={800}
            className="my-custom-grid"
          /></Suspense>
          
        </div>

        <Suspense fallback={null}>
          <SlidingCards
            cards={cardItems}
            className="mx-auto sizeCard"
            description
          />
        </Suspense>
      </div>

      <h2 className="nemone">خدمات ما </h2>
          <Suspense fallback={null}>  <KnowledgeConvergence
        title="تخصص های افرادتیم"
        badgeText="Beta"
        glowIntensity="high"
        dotColor="#059669"
      /></Suspense>
    
    </>
  );
}
export default Homepage;
