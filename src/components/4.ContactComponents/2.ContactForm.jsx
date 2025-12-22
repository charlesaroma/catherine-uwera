import React from 'react';
import { motion } from 'framer-motion';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const ContactForm = () => {
  const schema = Yup.object().shape({
    name: Yup.string().required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    message: Yup.string().required("Required"),
  });

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    // Simulate form submission
    setTimeout(() => {
      console.log("Form submitted:", values);
      alert("Thank you for your message! I'll get back to you soon.");
      resetForm();
      setSubmitting(false);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative border border-white/10 rounded-lg p-6 md:p-8 bg-black/30 backdrop-blur-sm"
    >
      {/* Subtle Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-[#50C878]/20 to-[#50C878]/5 rounded-lg blur-xl opacity-50"></div>

      <div className="relative z-10">
        <h3 className="text-[1.5rem] font-serif font-bold text-white mb-6 tracking-[-0.015em]">
          Send Me a Message
        </h3>
        <Formik
          initialValues={{ name: "", email: "", message: "" }}
          validationSchema={schema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              <div>
                <Field
                  name="name"
                  placeholder="Your Name"
                  className="w-full p-3 rounded bg-black/50 border border-white/10 focus:ring-2 focus:ring-[#50C878] focus:border-[#50C878] transition-all duration-300 text-white placeholder-[#A0A0A0] outline-none text-sm"
                />
                <ErrorMessage name="name" component="div" className="text-[#50C878] text-xs mt-1" />
              </div>
              <div>
                <Field
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  className="w-full p-3 rounded bg-black/50 border border-white/10 focus:ring-2 focus:ring-[#50C878] focus:border-[#50C878] transition-all duration-300 text-white placeholder-[#A0A0A0] outline-none text-sm"
                />
                <ErrorMessage name="email" component="div" className="text-[#50C878] text-xs mt-1" />
              </div>
              <div>
                <Field
                  name="message"
                  as="textarea"
                  placeholder="Your Message"
                  rows="4"
                  className="w-full p-3 rounded bg-black/50 border border-white/10 focus:ring-2 focus:ring-[#50C878] focus:border-[#50C878] transition-all duration-300 text-white placeholder-[#A0A0A0] resize-none outline-none text-sm"
                />
                <ErrorMessage name="message" component="div" className="text-[#50C878] text-xs mt-1" />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full border border-[#50C878] text-[#50C878] py-3 rounded hover:bg-[#50C878] hover:text-black transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </motion.div>
  );
};

export default ContactForm;
