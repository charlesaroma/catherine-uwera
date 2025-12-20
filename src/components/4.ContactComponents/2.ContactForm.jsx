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
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="border border-white/10 rounded-lg p-8 md:p-10"
    >
      <h2 className="text-[1.9375rem] font-serif font-bold text-white mb-8 tracking-[-0.015em]">
        Send Me a Message
      </h2>
      <Formik
        initialValues={{ name: "", email: "", message: "" }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-6">
            <div>
              <Field
                name="name"
                placeholder="Your Name"
                className="w-full p-4 rounded bg-black/50 border border-white/10 focus:ring-2 focus:ring-[#50C878] focus:border-[#50C878] transition-all duration-300 text-white placeholder-[#A0A0A0] outline-none"
              />
              <ErrorMessage name="name" component="div" className="text-[#50C878] text-sm mt-2" />
            </div>
            <div>
              <Field
                name="email"
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded bg-black/50 border border-white/10 focus:ring-2 focus:ring-[#50C878] focus:border-[#50C878] transition-all duration-300 text-white placeholder-[#A0A0A0] outline-none"
              />
              <ErrorMessage name="email" component="div" className="text-[#50C878] text-sm mt-2" />
            </div>
            <div>
              <Field
                name="message"
                as="textarea"
                placeholder="Your Message"
                rows="6"
                className="w-full p-4 rounded bg-black/50 border border-white/10 focus:ring-2 focus:ring-[#50C878] focus:border-[#50C878] transition-all duration-300 text-white placeholder-[#A0A0A0] resize-none outline-none"
              />
              <ErrorMessage name="message" component="div" className="text-[#50C878] text-sm mt-2" />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full border border-[#50C878] text-[#50C878] py-4 rounded hover:bg-[#50C878] hover:text-black transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </Form>
        )}
      </Formik>
    </motion.div>
  );
};

export default ContactForm;
