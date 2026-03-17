"use client";
//----------------------------------------------------
import { useRouter } from "next/navigation";
import Image from "next/image";
import "./css/BackButton.css"
//----------------------------------------------------
export default function BackButton() {
  const router = useRouter();

  return (
    <div className="backButton-container">
      <button
        onClick={() => router.back()}
        className="backButton"
        type="button"
      >
        <div className="backButton-image">
          <Image
            src="/images/arrow-b-l.png"
            alt="Back arrow"
            fill
            className="object-contain"
            sizes="13px"
          />
        </div>
        <span className="backButton-text">BACK</span>
      </button>
    </div>
  );
}