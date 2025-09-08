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
      className="bg-gray-800/50 rounded-2xl p-8"
    >
      <h2 className="text-2xl font-bold mb-6">Send Me a Message</h2>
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
                className="w-full p-4 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 text-white placeholder-gray-400"
              />
              <ErrorMessage name="name" component="div" className="text-red-400 text-sm mt-1" />
            </div>
            <div>
              <Field
                name="email"
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 text-white placeholder-gray-400"
              />
              <ErrorMessage name="email" component="div" className="text-red-400 text-sm mt-1" />
            </div>
            <div>
              <Field
                name="message"
                as="textarea"
                placeholder="Your Message"
                rows="6"
                className="w-full p-4 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300 text-white placeholder-gray-400 resize-none"
              />
              <ErrorMessage name="message" component="div" className="text-red-400 text-sm mt-1" />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-pink-600 to-purple-600 py-4 rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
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
