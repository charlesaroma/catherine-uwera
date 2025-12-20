import React from "react";
import ContactHeroSection from "../../components/4.ContactComponents/1.ContactHeroSection.jsx";
import ContactForm from "../../components/4.ContactComponents/2.ContactForm.jsx";
import ContactInfo from "../../components/4.ContactComponents/3.ContactInfo.jsx";

function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <ContactHeroSection />
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
