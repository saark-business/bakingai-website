export default function TechnologiesOffer({
  technologies,
  offers,
}: {
  technologies: { type: string; subTechs: { name: string; desc: string }[] }[];
  offers: { name: string; desc: string }[];
}) {
  return (
    <div>
      <section className="container mx-auto px-6">
        <div className="">
          <article id="marketing-technologies" className="pt-44">
            <h2 className="text-2xl font-semibold tracking-tight">
              Technologies We Use
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
              {technologies.map((tech) => (
                <div key={tech.type}>
                  <p className="font-medium mb-4 text-xl text-zapier-blue">
                    {tech.type}
                  </p>
                  <div className="space-y-2">
                    {tech.subTechs.map((sub) => (
                      <p key={sub.name} className="text-sm">
                        <span className="text-black underline">
                          {sub.name}
                          {"   "}
                        </span>
                        {sub.desc}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </article>

          <div id="marketing-offer" className="pt-44">
            <h2 className="text-2xl font-semibold">What We Offer</h2>
            <div className="mt-6  gap-4 flex flex-wrap">
              {offers.map((offer) => (
                <div key={offer.name} className="border-black/70 rounded-xl border w-full p-4 transition-all duration-300  hover:scale-[1.1] hover:bg-zapier-offwhite hover:shadow-lg hover:-translate-y-2">
                  <div className="text-black font-semibold">{offer.name}</div>
                  <div className="text-muted-foreground text-sm">{offer.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
