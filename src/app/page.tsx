"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumLargeSizeLargeTitles"
        background="grid"
        cardStyle="soft-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="El Momento"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="An Unforgettable Dining Experience"
      description="Discover the art of fine dining in the heart of Islamabad. El Momento combines premium ingredients with timeless culinary techniques."
      buttons={[
        {
          text: "Book a Table",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/grey-painted-fancy-restaurant-with-empty-dinner-table_140725-8730.jpg",
          imageAlt: "Restaurant ambiance",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-tropical-cocktail-close-up_23-2148517055.jpg",
          imageAlt: "Gourmet dish",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/parent-child-spending-time-together-with-cinematic-style-view_23-2151587555.jpg",
          imageAlt: "Interior setting",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="A Passion for Excellence"
      description={[
        "At El Momento, we believe food is a celebration of life. Each plate is crafted with precision, bringing the finest flavors to Islamabad's culinary scene.",
        "Join us for an experience that honors tradition while embracing modern refinement.",
      ]}
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Signature Prime Steak",
          price: "PKR 5,500",
          imageSrc: "http://img.b2bpic.net/free-photo/well-done-steak-with-cherry-tomato-asparagus_140725-2238.jpg",
        },
        {
          id: "p2",
          name: "Truffle Mushroom Soup",
          price: "PKR 1,800",
          imageSrc: "http://img.b2bpic.net/free-photo/black-plate-with-black-pasta-quail-eggs-dark-background_23-2148340358.jpg",
        },
        {
          id: "p3",
          name: "Pan-Seared Sea Bass",
          price: "PKR 4,200",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-shrimp-salad-with-bell-peppers-arugula-plate-wood_141793-11674.jpg",
        },
        {
          id: "p4",
          name: "Dark Chocolate Ganache",
          price: "PKR 1,200",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-little-creamy-cake-with-chocolate-cookies-dark-surface-biscuit-cake-sweet-pie-sugar-cookie_140725-118183.jpg",
        },
        {
          id: "p5",
          name: "Herb-Crusted Lamb",
          price: "PKR 4,800",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-fried-ribs-with-potatoes-herbs_141793-4616.jpg",
        },
        {
          id: "p6",
          name: "Garden Harvest Salad",
          price: "PKR 1,500",
          imageSrc: "http://img.b2bpic.net/free-photo/tuna-salad-with-lettuce-olives-corn-tomatoes-top-view_114579-8289.jpg",
        },
      ]}
      title="Our Signature Creations"
      description="Savor the artistry in every bite, meticulously curated by our master chefs."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      negativeCard={{
        items: [
          "No compromise on ingredient freshness",
          "Authentic sourcing practices",
        ],
      }}
      positiveCard={{
        items: [
          "Award-winning culinary team",
          "Elegant atmosphere perfect for occasions",
          "Central Islamabad location",
        ],
      }}
      title="Why El Momento?"
      description="Experience superior hospitality and unmatched culinary standards."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="The best dining experience in Islamabad by far! The steaks are perfect, and the ambiance is unmatched."
      rating={5}
      author="Sarah Ahmed"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-friends-restaurant_23-2148395392.jpg",
          alt: "Sarah Ahmed",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-beautiful-asian-girl-barista-working-cafe-holding-cup-tea-giving-client-their-order_1258-199284.jpg",
          alt: "John Doe",
        },
        {
          src: "http://img.b2bpic.net/free-photo/distracted-student-sitting-class_1153-23.jpg",
          alt: "Ali Khan",
        },
        {
          src: "http://img.b2bpic.net/free-photo/couple-having-date-together-luxurious-restaurant_23-2150517418.jpg",
          alt: "Fatima Zara",
        },
        {
          src: "http://img.b2bpic.net/free-photo/friends-eating-conversating-restaurant_23-2148006709.jpg",
          alt: "Happy Customer",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "Do I need a reservation?",
          content: "Yes, we highly recommend booking in advance, especially for weekends.",
        },
        {
          id: "2",
          title: "Is parking available?",
          content: "Yes, complimentary valet parking is available for all guests.",
        },
        {
          id: "3",
          title: "Do you offer private dining?",
          content: "We have private sections available for corporate events and special celebrations.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/staff-member-calculates-check-tablet_482257-91247.jpg"
      title="Frequently Asked Questions"
      description="Everything you need to know about your dining visit."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-animated",
      }}
      tag="Bookings"
      title="Reserve Your Table"
      description="Join us today for a memorable evening. Drop your email to receive our special menu updates."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#menu",
            },
          ],
        },
        {
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="El Momento"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
