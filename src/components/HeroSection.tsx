import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="bg-[radial-gradient(circle,rgba(245,244,240,1)40%,rgba(173,164,146,1)100%)] ">
      <div className="zapier-container ">
        {/* Hero content */}
        <div className="flex flex-col h-[70vh] justify-center items-center">
          <div className="w-full  mb-8 lg:mb-0 flex flex-col justify-center items-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black lg:leading-[1em] text-center mb-4 lg:w-[50vw]">
              AI-Powered Growth Engine for Modern Brands
            </h1>
            <p className="zapier-paragraph text-gray-600 mb-8 text-center">
              Creative Studio. Custom AI. Immersive Brand Experiences.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-center">
              <Link href="/contact" className="zapier-btn-primary text-center">
                Get a Demo
              </Link>
              <Link
                href="/services"
                className="zapier-btn-secondary text-center"
              >
                Explore Our Services
              </Link>
            </div>

            {/* Trusted by section 
            <div>
              <p className="text-sm text-gray-200 mb-4">
                Trusted by leading companies across India:
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <Image
                  src="https://ext.same-assets.com/2094157027/1522065846.png"
                  alt="Thomson Reuters"
                  width={120}
                  height={24}
                  className="h-6 w-auto"
                />
                <Image
                  src="https://ext.same-assets.com/2094157027/425610784.png"
                  alt="Meta"
                  width={80}
                  height={24}
                  className="h-6 w-auto"
                />
                <Image
                  src="https://ext.same-assets.com/2094157027/2927062559.png"
                  alt="HP"
                  width={50}
                  height={24}
                  className="h-6 w-auto"
                />
                <Image
                  src="https://ext.same-assets.com/2094157027/465742278.png"
                  alt="Lowe's"
                  width={80}
                  height={24}
                  className="h-6 w-auto"
                />
                <Image
                  src="https://ext.same-assets.com/2094157027/2349344298.png"
                  alt="P & G"
                  width={50}
                  height={24}
                  className="h-6 w-auto"
                />
                <Image
                  src="https://ext.same-assets.com/2094157027/928877388.png"
                  alt="Hermes"
                  width={80}
                  height={24}
                  className="h-6 w-auto"
                />
              </div>
            </div>
            */}
          </div>
          {
            // <div className="w-full lg:w-1/2 justify-center lg:justify-end flex">
            //   <div className="relative w-full max-w-lg h-full rounded-xl">
            //     <form className="bg-[#f5f1e1]/20 backdrop-blur-lg p-8 rounded-xl border border-white shadow-2xl mt-8 space-y-4">
            //       {/* First Name and Last Name Row */}
            //       <div className="grid lg:grid-cols-2 gap-4">
            //         <div className="w-full">
            //           <label
            //             htmlFor="firstName"
            //             className="text-white font-medium"
            //           >
            //             First name*
            //           </label>
            //           <input
            //             id="firstName"
            //             name="firstName"
            //             type="text"
            //             // value={formData.firstName}
            //             // onChange={handleInputChange}
            //             required
            //             className=" h-10 w-full rounded text-white focus:outline-white p-4 border outline-none  bg-transparent"
            //             placeholder=""
            //           />
            //         </div>
            //         <div className="w-full">
            //           <label
            //             htmlFor="lastName"
            //             className="text-white font-medium"
            //           >
            //             Last name*
            //           </label>
            //           <input
            //             id="lastName"
            //             name="lastName"
            //             type="text"
            //             // value={formData.lastName}
            //             // onChange={handleInputChange}
            //             required
            //             className=" h-10 w-full rounded text-white focus:outline-white p-4 border outline-none  bg-transparent"
            //             placeholder=""
            //           />
            //         </div>
            //       </div>
            //
            //       {/* Company Email */}
            //       <div className="">
            //         <label htmlFor="email" className="text-white font-medium">
            //           Company email*
            //         </label>
            //         <input
            //           id="email"
            //           name="email"
            //           type="email"
            //           // value={formData.email}
            //           // onChange={handleInputChange}
            //           required
            //           className=" h-10 w-full rounded text-white focus:outline-white p-4 border outline-none  bg-transparent"
            //           placeholder=""
            //         />
            //       </div>
            //
            //       {/* Message */}
            //       <div className="">
            //         <label htmlFor="message" className="text-white font-medium">
            //           How can we help?*
            //         </label>
            //         <textarea
            //           id="message"
            //           name="message"
            //           // value={""}
            //           // onChange={""}
            //           required
            //           rows={4}
            //           className="min-h-10 w-full rounded text-white focus:outline-white p-4 border outline-none  bg-transparent"
            //           placeholder=""
            //         />
            //       </div>
            //       {/*
            //        Privacy Policy
            //       <div className="text-sm text-muted-foreground leading-relaxed">
            //         <button
            //           type="button"
            //           className="text-primary hover:underline focus:underline"
            //         >
            //           Privacy Policy
            //         </button>
            //         .
            //       </div>
            //       */}
            //
            //       {/* Submit Button */}
            //       <button
            //         type="submit"
            //         className="w-full bg-white/60 rounded-md font-semibold py-3 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            //       >
            //         SEND
            //       </button>
            //     </form>
            //   </div>
            // </div>
          }
        </div>
      </div>
    </section>
  );
}
