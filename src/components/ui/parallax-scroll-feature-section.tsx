'use client'

import { useRef } from "react"
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from "lucide-react"

export interface ParallaxSection {
  id: number | string;
  title: string;
  description: string;
  imageUrl: string;
  reverse?: boolean;
}

export const ParallaxScrollFeatureSection = ({ sections }: { sections: ParallaxSection[] }) => {
    // Create refs and animations for each section
    const sectionRefs = sections.map(() => useRef(null));
    
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const scrollYProgress = sections.map((_, index) => {
        return useScroll({
            target: sectionRefs[index],
            offset: ["start end", "center start"]
        }).scrollYProgress;
    });

    // Create animations for each section
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const opacityContents = scrollYProgress.map(progress => 
        useTransform(progress, [0, 0.7], [0, 1])
    );
    
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const clipProgresses = scrollYProgress.map(progress => 
        useTransform(progress, [0, 0.7], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"])
    );
    
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const translateContents = scrollYProgress.map(progress => 
        useTransform(progress, [0, 1], [-50, 0])
    );

  return (
    <div className="bg-background text-foreground relative z-10 w-full pb-32">
       <div className="flex flex-col md:px-0 px-10 max-w-6xl mx-auto space-y-32">
            {sections.map((section, index) => (
                <div 
                    key={section.id}
                    ref={sectionRefs[index]} 
                    className={`min-h-[80vh] flex items-center justify-center lg:gap-40 md:gap-20 gap-10 flex-col md:flex-row ${section.reverse ? 'md:flex-row-reverse' : ''}`}
                >
                    <motion.div style={{ y: translateContents[index] }} className="flex-1">
                        <div className="text-4xl md:text-5xl lg:text-6xl max-w-sm font-bold tracking-tight">{section.title}</div>
                        <motion.p 
                            style={{ y: translateContents[index] }} 
                            className="text-muted-foreground whitespace-pre-line max-w-sm mt-8 text-neutral-400"
                        >
                            {section.description}
                        </motion.p>
                    </motion.div>
                    <motion.div 
                        style={{ 
                            opacity: opacityContents[index],
                            clipPath: clipProgresses[index],
                        }}
                        className="relative flex-1"
                    >
                        <div className="relative aspect-square w-full md:max-w-md max-w-sm rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                          <img 
                              src={section.imageUrl} 
                              className="w-full h-full object-cover" 
                              alt={`Section ${section.title}` }
                          />
                        </div>
                    </motion.div>
                </div>
            ))}
        </div>
    </div>
  );
};
