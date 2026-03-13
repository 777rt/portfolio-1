import { useRef, useState } from 'react';
import { m as motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker, HiCheckCircle, HiXCircle } from 'react-icons/hi';
import emailjs from '@emailjs/browser';
import { useLanguage } from '../context/LanguageContext';

// ─── EmailJS configuration ─────────────────────────────────────────────────
// To make this form work:
// 1. Go to https://www.emailjs.com and create a FREE account
// 2. Add an Email Service (Gmail, Outlook, etc.) → copy the Service ID
// 3. Create an Email Template → copy the Template ID
//    Template variables to use: {{from_name}}, {{from_email}}, {{message}}
// 4. Go to Account > API Keys → copy your Public Key
// 5. Replace the three values below:
const EMAILJS_SERVICE_ID  = 'service_elnetuk';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'template_ogdpov3';  // e.g. 'template_xyz456'
const EMAILJS_PUBLIC_KEY  = 'MHxG9xXGs4tymP_So';   // e.g. 'abcDEFghiJKL'
// ───────────────────────────────────────────────────────────────────────────

const Contact = () => {
  const { t } = useLanguage();
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [form, setForm] = useState({ from_name: '', from_email: '', message: '' });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.from_name || !form.from_email || !form.message) return;

    setStatus('loading');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatus('success');
      setForm({ from_name: '', from_email: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
  };

  return (
    <section className="py-24 relative bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t.contact.title}<span className="text-blue-600">.</span>
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-6">{t.contact.subtitle}</h3>
            <div className="space-y-6">
              <div className="flex items-center space-x-4 md:space-x-6">
                <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 text-xl md:text-2xl border border-blue-100/50 dark:border-blue-800/50">
                  <HiMail />
                </div>
                <div className="min-w-0">
                  <p className="text-gray-500 dark:text-slate-400 text-xs md:text-sm font-medium">{t.contact.email_label}</p>
                  <p className="text-gray-900 dark:text-white font-bold text-base md:text-lg break-all">{t.contact.email_label === 'Email me at' ? 'renatoantonio.sc10@gmail.com' : 'renatoantonio.sc10@gmail.com'}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 md:space-x-6">
                <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 bg-gray-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-gray-600 dark:text-slate-400 text-xl md:text-2xl border border-gray-100 dark:border-slate-700">
                  <HiPhone />
                </div>
                <div>
                  <p className="text-gray-500 dark:text-slate-400 text-xs md:text-sm font-medium">{t.contact.phone_label}</p>
                  <p className="text-gray-900 dark:text-white font-bold text-base md:text-lg">+56 9 8899 3147</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 md:space-x-6">
                <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 bg-gray-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-gray-600 dark:text-slate-400 text-xl md:text-2xl border border-gray-100 dark:border-slate-700">
                  <HiLocationMarker />
                </div>
                <div>
                  <p className="text-gray-500 dark:text-slate-400 text-xs md:text-sm font-medium">{t.contact.location_label}</p>
                  <p className="text-gray-900 dark:text-white font-bold text-base md:text-lg">{t.contact.location}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5 p-6 md:p-8 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-3xl"
          >
            <div>
              <input
                type="text"
                name="from_name"
                value={form.from_name}
                onChange={handleChange}
                placeholder={t.contact.name_placeholder}
                required
                className="w-full p-4 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors shadow-sm placeholder:text-gray-400 dark:placeholder:text-slate-500"
              />
            </div>
            <div>
              <input
                type="email"
                name="from_email"
                value={form.from_email}
                onChange={handleChange}
                placeholder={t.contact.email_placeholder}
                required
                className="w-full p-4 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors shadow-sm placeholder:text-gray-400 dark:placeholder:text-slate-500"
              />
            </div>
            <div>
              <textarea
                rows="4"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder={t.contact.message_placeholder}
                required
                className="w-full p-4 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors resize-none shadow-sm placeholder:text-gray-400 dark:placeholder:text-slate-500"
              />
            </div>

            {/* Submit button */}
            <motion.button
              type="submit"
              disabled={status === 'loading'}
              whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {status === 'loading' ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  {t.contact.sending}
                </>
              ) : t.contact.send}
            </motion.button>

            {/* Success / Error feedback */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm font-medium"
              >
                <HiCheckCircle className="text-xl shrink-0" />
                {t.contact.success}
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm font-medium"
              >
                <HiXCircle className="text-xl shrink-0" />
                {t.contact.error}
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
