"use client";
import { cn } from "@/lib/utils";
import React from "react";

interface MeteorsProps {
  number?: number;
  className?: string;
}

export const Meteors = ({ number = 8, className }: MeteorsProps) => {
  const meteors = new Array(number || 8).fill(true);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {meteors.map((el, idx) => (
        <div
          key={"meteor" + idx}
          className={cn(
            "absolute animate-meteor-slide opacity-0",
            className
          )}
          style={{
            top: Math.random() * 50 + "%",
            left: Math.random() * 50 + "%",
            animationDelay: Math.random() * 8 + "s",
            animationDuration: "6s",
          }}
        >
          {/* Meteor dot */}
          <div className="h-1 w-1 rounded-full bg-gradient-to-r from-orange-400/60 to-orange-500/40 shadow-lg shadow-orange-500/20" />
          
          {/* Meteor trail */}
          <div className="absolute top-0 left-0 h-px w-12 bg-gradient-to-r from-orange-400/40 via-orange-500/20 to-transparent transform -rotate-45 origin-left" />
        </div>
      ))}
    </div>
  );
};