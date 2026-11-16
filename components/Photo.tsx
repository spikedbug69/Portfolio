"use client";
import { useState } from "react";
export default function Photo() {
  const [hide, setHide] = useState(false);
  if (hide) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="photo" src="/resources/profile.png" alt="Ajay M Nambiar" onError={() => setHide(true)} />;
}
