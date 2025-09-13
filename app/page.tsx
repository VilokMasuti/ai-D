import Link from 'next/link';
import LaserFlow from "../app/Components/ui/LaserFlow";
import { TextHoverEffect } from "../app/Components/ui/text-hover-effect";
import TextType from '../app/Components/ui/TextType';
const Page = () => {
  return (
    <main className="min-h-screen w-full relative overflow-hidden">
      {/* Laser Background Layer */}
      <div className="absolute inset-0 -z-10">
        <LaserFlow
    color="#600000"


          speed={0.6}
          direction="pingpong"
          scale={1.1}
          opacity={0.8}
          mouseInteractive={true}
        />
      </div>

      {/* Content Layer */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-white">
        {/* Title */}
<div className=" h-[5rem] sm:h-[10rem] md:h-[12rem] lg:h-[15rem]  xl:h-[23rem] [#7a0e0e w-full flex items-center justify-center">
  <TextHoverEffect
    text="DETECTER"

  />
</div>

        {/* Description */}
<TextType
  text={[
    "AI-Powered Object Detection",
    "For Humans- Highlights in Red & Plays a Song",
    "For Objects -Identifies & Labels Objects Instantly"
  ]}
  typingSpeed={75}
  pauseDuration={1500}
  showCursor={true}
  textColors={['#7a0e0e']}
  cursorCharacter="|"
  className="w-full text-center text-[#7a0e0e]    antialiased
             text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl
             px-4 sm:px-6 md:px-8 lg:px-10  uppercase  font-serif"
  style={{ wordBreak: 'break-word' }}
/>

        {/* Button */}
        <button className=" mt-[4rem]    px-6 py-2 rounded-md  transition z-1 bg-gradient-to-b from-black to-gray-900 border b border-gray-800  text-center shadow-2xl mask-b-from-red-500 mask-t-from-2.5 text-[#7a0e0e] uppercase animate-pulse duration-1000 hover:ring-red-500">
          <Link href='/object'>
   Call to Action
          </Link>

        </button>
      </section>
    </main>
  );
};

export default Page;
