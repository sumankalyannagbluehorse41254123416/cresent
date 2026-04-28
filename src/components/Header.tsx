"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import NavItem from "./NavItem";




export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      label: "ABOUT US",
      hoverPanel: {
        title: "ABOUT US",
        points: [
          { title: "Profile", image: "/assets/images/profile_banner.jpg" },
          { title: "Principals & Suppliers", image: "/assets/images/principals_banner.jpg" },
          // { title: "Associates & Joint Ventures", image: "/assets/images/associates_banner.jpg" },
        ],
        image: "/assets/images/about.jpg",
      },
    },
    {
      label: "CRESCENT GROUP",
      hoverPanel: {
        title: "CRESCENT GROUP",
        points: [
          {
            title: "Crescent Organics Pvt Ltd",
            image: "/assets/images/crescent_menu.jpg",
            children: [
              { title: "ABOUT THE COMPANY", url: "/about-the-company" },
              { title: "PRODUCT LIST", url: "/product-list" },
              { title: "INDUSTRIES SERVED", url: "/industries-served" },
              { title: "LOGISTICS", url: "/logistics" },
              { title: "SUSTAINABILITY", url: "/sustainability" },
              { title: "ISO CERTIFICATE", url: "/iso-certificate" },
            ],
          },

          {
            title: "Crescent Healthcare",
            image: "/assets/images/crescent_health_menu.jpg",
            children: [
              { title: "ABOUT THE COMPANY", url: "/about-the-company3" },
              { title: "PRODUCT INFORMATION AND FEATURES", url: "/product-information-features1" },
              { title: "INDUSTRIES SERVED", url: "/industries-served2" },
              { title: "BROCHURE", url: "/brochure" },
              { title: "LOGISTICS", url: "/logistics" },
            ],
          },
        ],
        image: "/assets/images/crescent_group.jpg",
      },
    },
    {
      label: "CONTACT US",
      hoverPanel: {
        title: "CONTACT US",
        points: [
          { title: "Locations", image: "/assets/images/locations.jpg" },
          { title: "Current Job Openings", image: "/assets/images/jobs.jpg" },
          { title: "Network", image: "/assets/images/network.jpg" },
          { title: "Enquiry Form", image: "/assets/images/enquiry.jpg" },
        ],
        image: "/assets/images/contact_us.jpg",
      },
    },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className="sticky top-0 bg-white shadow-sm z-50">
        <div className="container mx-auto px-2 md:px-4">
          <div className="flex items-center justify-between h-[65px]  md:h-[100px] relative">
            {/* Left side: Logo and mobile 60-years image */}
            <div className="flex items-center">
              <Link href="/home">
                <Image
                  src="/assets/images/logo-e.png"
                  alt="Crescent Logo"
                  width={238}
                  height={85}
                  priority
                  className="h-[45px] md:h-[85px] w-auto"
                />
              </Link>

              {/* 60-years image for mobile - visible only on mobile */}
              <div className="ml-4 md:hidden">
                <Image
                  src="/assets/images/60-years.png"
                  alt="60th Anniversary"
                  width={68}
                  height={65}
                  className="w-14 md:w-24 h-auto"
                />
              </div>
            </div>


            {/* Desktop navigation and 60-years image */}
            <div className="hidden md:flex items-center gap-2">
              <NavItem items={navigationItems} />

              {/* 60-years image for desktop - visible only on desktop */}
              {/* <div className="ml-4">
                <Image
                  src="/assets/images/60-years.png"
                  alt="60th Anniversary"
                  width={98}
                  height={93}
                  className="w-25 h-auto"
                />
              </div> */}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 p-2 space-y-1.5 rounded"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-0.5 bg-black transition-transform duration-300 ${isMobileMenuOpen ? 'transform rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-5 h-0.5 bg-black transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`block w-5 h-0.5 bg-black transition-transform duration-300 ${isMobileMenuOpen ? 'transform -rotate-45 -translate-y-2' : ''}`}></span>
            </button>
          </div>
        </div>

        {/* Mobile menu with transition */}
        <div className={`
          md:hidden bg-white border-t 
          transition-all duration-500 ease-in-out 
          overflow-hidden
          ${isMobileMenuOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}
        `}>
          <div className="py-2 md:py-4">
            <NavItem items={navigationItems} isMobile={true} onLinkClick={() => setIsMobileMenuOpen(false)} />
          </div>
        </div>
      </header>
    </>
  );
}



