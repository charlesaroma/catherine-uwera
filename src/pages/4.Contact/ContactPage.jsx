import React from "react";
import ContactHeroSection from "../../components/4.ContactComponents/1.ContactHeroSection.jsx";
import ContactForm from "../../components/4.ContactComponents/2.ContactForm.jsx";
import ContactInfo from "../../components/4.ContactComponents/3.ContactInfo.jsx";

function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <ContactHeroSection />
      <div className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid lg:grid-cols-2 gap-12">
          <ContactForm />
          <ContactInfo />
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
