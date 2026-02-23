import Image from "next/image";


export default function Home() {

  return (
    <main>
      <section className="flex gap-6 mt-2.5 mx-16 justify-center" aria-label="Main content">
        <div className="bg-[#f8f8f8] rounded-[30px] w-[720px] h-[530px] flex gap-8 flex-col px-16 py-24.5 items-start">
          <h1 className="font-medium text-5xl text-text leading-[117%] tracking-[-0.02em]">Unlock your potential with the best <span className="bg-silver-strawberry rounded-lg inline-block leading-none italic font-normal ">language</span> tutors</h1>
          <p className="font-normal text-base leading-[136%] tracking-[-0.02em]">Embark on an Exciting Language Journey with Expert Language Tutors: Elevate your language proficiency to new heights by connecting with highly qualified and experienced tutors.</p>
          <button className="px-22 py-4 bg-dark-salmon hover:bg-silver-strawberry transition duration-300 ease-in-out font-bold text-lg rounded-xl leading-[156%] mt-8">Get started</button>
        </div>
        <div>
          <Image src='/block.png' alt="Block Image" width={568} height={530}></Image>
        </div>
      </section>
      <section className="px-30.75 py-10 rounded-[30px] border-dashed border-dark-salmon border-[1.5px] mt-6 mb-8 mx-16" aria-label="Secondary content">
        <ul className="flex gap-25 flex-row items-center justify-center">
          <li className="flex gap-3 font-normal text-sm leading-[120%] tracking-[-0.02em] items-center"><span className="font-medium text-[28px] leading-[114%] tracking-[-0.02em] whitespace-nowrap">32,000 +</span>Experienced tutors</li>
          <li className="flex gap-3 font-normal text-sm leading-[120%] tracking-[-0.02em] items-center"><span className="font-medium text-[28px] leading-[114%] tracking-[-0.02em] whitespace-nowrap">300,000 +</span>5-star tutor reviews</li>
          <li className="flex gap-3 font-normal text-sm leading-[120%] tracking-[-0.02em] items-center"><span className="font-medium text-[28px] leading-[114%] tracking-[-0.02em] whitespace-nowrap">120 +</span>Subjects taught</li>
          <li className="flex gap-3 font-normal text-sm leading-[120%] tracking-[-0.02em] items-center"><span className="font-medium text-[28px] leading-[114%] tracking-[-0.02em] whitespace-nowrap">200 +</span>Tutor nationalities</li>
        </ul>
      </section>
    </main>
  );
}
