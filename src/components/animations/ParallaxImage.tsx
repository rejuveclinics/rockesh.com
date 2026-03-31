"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  speed?: number;
  grayscale?: boolean;
}

export default function ParallaxImage({
  src, alt, className = "", containerClassName = "",
  speed = 0.3, grayscale = true,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    if (!container || !image) return;

    const distance = container.offsetHeight * speed;
    gsap.set(image, { y: -distance, scale: 1.2 });
    const anim = gsap.to(image, {
      y: distance, ease: "none",
      scrollTrigger: { trigger: container, start: "top bottom", end: "bottom top", scrub: true },
    });
    return () => { anim.kill(); };
  }, [speed]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${containerClassName}`}>
      <div ref={imageRef} className="w-full h-full">
        <Image src={src} alt={alt} fill sizes="100vw"
          className={`object-cover ${grayscale ? "grayscale hover:grayscale-0 transition-all duration-1000" : ""} ${className}`}
        />
      </div>
    </div>
  );
}
