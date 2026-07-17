import React from "react";
import logoImg from "../assets/Logo.png";

interface AkaLogoProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function AkaLogo({ size = 120, className, style }: AkaLogoProps) {
  return (
    <img
      src={logoImg}
      alt="AKA Logo"
      style={{ height: size, width: "auto", ...style }}
      className={className}
    />
  );
}

