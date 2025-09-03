import Link from "next/link.js";
import { glossaries } from "./glossary.js";

function Glossary() {
  return (
    <div className="">
      <div className="bg-[url('/glossary.png')] w-zreen text-center h-[50vh] bg-cover bg-no-repeat flex flex-col justify-center">
        <div className="bg-gray-700/50 h-[50vh] absolute w-full left-0 top-20 z-10"></div>
        <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white z-20 lg:leading-[1em]">
          The Baking AI Glossary
        </h1>
        <p className="text-white max-w-7-xl text-xl m-4 z-20">
          The glossary was created by data scientists and Artificial
          Intelligence (AI) experts.
        </p>
      </div>
      <div className=" zapier-container lg:p-24 px-8 py-12 max-w-7xl">
        <div className="my-8 flex flex-wrap gap-4">
          {glossaries.map((glossary) => (
            <Link
              href={`/glossary/#${glossary.name}`}
              key={glossary.name}
              className=" bg-zapier-blue text-white text-center p-4"
            >
              {glossary.name}
            </Link>
          ))}
        </div>
        {glossaries.map((glossary) => (
          <div key={glossary.name} className="py-12" id={glossary.name}>
            <h2 className="font-bold text-4xl mt-12 mb-4">{glossary.name}</h2>
            {glossary.subTopics.map((sub) => (
              <div key={sub.name} className="my-8">
                <div className="font-bold text-xl">{sub.name}</div>
                <div>{sub.content}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Glossary;
