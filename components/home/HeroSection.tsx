import React from "react";
import { Button } from "../ui/button";
import { ArrowRight, Sparkle, Sparkles } from "lucide-react";
import { Badge } from "../ui/badge";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative mx-auto flex flex-col z-0 items-center justify-center py-16 sm:py-20 lg:pb-28 transition-all animate-in lg:px-12 max-w-7xl ">
      <div className="relative p-[1px] overflow-hidden rounded-full bg-linear-to-r from-rose-200 via-rose-500 to-rose-800 animate-gradient-x">
        <Badge
          className="relative px-6 py-2 text-base font-medium bg-white rounded-ful group-hover:bg-gray-50 transition-colors duration-200"
          variant={"secondary"}
        >
          <Sparkles className="h-6 w-6 mr-2 animate-pulse text-rose-500 " />
          
          <p className="text-base text-rose-600">Powerd by AI</p>
        </Badge>
      </div>

      <h1 className="font-black text-center py-6">
        Transfome PDF's into{" "}
        <span className="relative inline-block">
          <span className="relative z-10 px-2">consice</span>

          <span
            className="absolute inset-0 bg-rose-200/50 -rotate-2 rounded-lg -skew-y-1"
            aria-hidden="true"
          ></span>
        </span>{" "}
        simmaries
      </h1>

      <h2 className="text-lg sm:text-xl lg:text-2xl text-center px-4 lg:px-0 lg:max-w-4xl text-gray-600">
        Get a beautiful summary reel of the document in seconds
      </h2>

      <Button
        variant={"link"}
        className="text-white mt-6 text-base sm:text-lg lg:text-xl rounded-full px-8 sm:px-10 lg:px-12 py-6 sm:py-7 lg:py-8 lg:mt-16 bg-linear-to-r from-slate-900 to-rose-500 hover:from-rose-500 hover:to-slate-900 hover:no-underline font-bold shadow-lg transition-all duration-300"
      >
        <Link href="/#pricing" className="flex gap-2 items-center">
          <span>Try Sumify </span>
          <ArrowRight className="animate-pulse" />
        </Link>
      </Button>
    </section>
  );
};

export default HeroSection;
