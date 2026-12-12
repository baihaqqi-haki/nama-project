import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
    <div className="flex justify-items-center px-10 ">
      
      {/* Content */}
      <div className="flex flex-1 items-center justify-center gap-20 px-10">
        
        {/* Foto */}
        <div className="shrink-0">
          <div className="h-60 w-60 overflow-hidden rounded-full border-8 border-white">
            <Image
              src="/ky 3.jpg"
              alt="Foto Rizky"
              width={500}
              height={500}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Biodata */}
        <div className="max-w-2xl font-semibold">
          <h1 className="mb-2 text-4xl font-bold">
            I am Rizky Dwi Afrilian
          </h1>

          <p className="mb-4 text-xl text-gray-200">
            Pelajar SMK Telkom Malang
          </p>

          <p className="text-lg leading-relaxed">
            I am a student at SMK Telkom Malang, majoring in Software
            Engineering (RPL). I am interested in technology, especially
            programming and application development. I have learned several
            programming languages and technologies, such as Java, HTML, CSS,
            and JavaScript. I enjoy learning new things, working on projects,
            and improving my skills. I hope to continue developing my
            knowledge and become a skilled programmer in the future.
          </p>
        </div>

      </div>
    </div>
    
  </>
  );
}