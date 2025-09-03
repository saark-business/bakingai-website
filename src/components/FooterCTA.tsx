"use client";
import { ArrowRight, Download, Calendar } from "lucide-react";
import { StickyBanner } from "@/components/ui/sticky-banner";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import Link from "next/link";

export function FooterCTA() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    document.body.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setEmail("");
      }
      if (e.key === "Enter") {
        handleSubmit();
      }
    });
  }, []);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      if (!email?.trim()) {
        setLoading(false);
        toast.warning("Email is required");
        return;
      } else if (!/\S+@\S+\.\S+/.test(email)) {
        toast.warning("Invalid email address");
        setLoading(false);
        return;
      } else if (!/\S+@\S+\.\S+/.test(email)) {
      }
      setOpen(false);
      toast.promise(
        fetch("/api/pdf", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }),
        {
          loading: "Sending...",
          success: (res) => {
            if (res.ok) {
              setLoading(false);
              setEmail("");
              return `Email sent successfully`;
            }
          },
          error: "Error",
        },
      );
    } catch (e) {
      toast("Something went wrong");
      setLoading(false);
      console.log("error", e);
    }
  };

  return (
    <StickyBanner className="flex flex-col" hideOnScroll={!open}>
      <div className="fixed bottom-0 right-0 left-0  border-t border-gray-200 bg-white/60 shadow-lg">
        {/* Main CTA Buttons */}
        <div className="text-sm flex flex-col md:flex-row gap-3 px-4 py-2 max-w-7xl mx-auto">
          <Link href={"/contact"} className="flex-1 h-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 group">
          <button className="flex-1 h-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 group">
            <Calendar className="w-5 h-5 hidden lg:block" />
            Book a Free AI Strategy Demo
            <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
          </button>
            </Link>
          <button
            className="flex-1 h-10 lg:w-[50vw] bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 flex items-center justify-center gap-2 group"
            onClick={() => setOpen(true)}
          >
            <Download className="hidden lg:block lg:w-5 lg:h-5 h-8 w-8" />
            Download Sample Book: Rank in Google's AI Overview in 2025
          </button>
          <div
            className={`bg-black/50 z-10 top-0 left-0 h-screen w-screen ${open ? "fixed" : "hidden"}`}
          >
            <dialog
              open={open}
              className="z-40 fixed top-[30%] px-12 py-8 rounded-lg"
            >
              <h4 className="text-lg md:text-2xl text-neutral-600 dark:text-neutral-100 font-bold text-center ">
                Get your AEO Playbook now!
              </h4>
              <div className="flex justify-center items-center h-24">
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10 rounded w-full p-4 border outline-none border-black bg-transparent"
                />
              </div>
              <div className="flex justify-center gap-8">
                <button
                  className="px-2 py-1 bg-gray-200 text-black dark:bg-black dark:border-black dark:text-white border border-gray-300 rounded-md text-sm w-28"
                  onClick={() => {
                    setOpen(false);
                    setEmail("");
                  }}
                >
                  Cancel
                </button>
                <button
                  className="bg-black text-white disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-white text-sm px-2 py-1 rounded-md border border-black w-28"
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  Get PDF
                </button>
              </div>
            </dialog>
          </div>
        </div>

        {/* Sticky CTA Bar */}
        <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white px-4 w-full py-2 text-center">
          <div className="flex items-center justify-center text-sm font-medium">
            <span>Get AI-Optimized in 14 Days</span>
            <ArrowRight className="w-4 h-4" />
            <button className="underline hover:no-underline font-semibold">
              Book a Strategy Session
            </button>
          </div>
        </div>
      </div>
    </StickyBanner>
  );
}
