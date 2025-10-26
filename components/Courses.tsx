'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

const Courses = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const courses = [
    {
      id: 1,
      title: t('courses.english.title'),
      description: t('courses.english.description'),
      level: t('courses.english.level'),
      duration: t('courses.english.duration'),
      price: t('courses.english.price'),
      features: [
        t('courses.english.features.grammar'),
        t('courses.english.features.conversation'),
        t('courses.english.features.business'),
        t('courses.english.features.certification'),
      ],
      color: 'from-blue-500 to-blue-600',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
        </svg>
      ),
    },
    {
      id: 2,
      title: t('courses.french.title'),
      description: t('courses.french.description'),
      level: t('courses.french.level'),
      duration: t('courses.french.duration'),
      price: t('courses.french.price'),
      features: [
        t('courses.french.features.grammar'),
        t('courses.french.features.conversation'),
        t('courses.french.features.culture'),
        t('courses.french.features.certification'),
      ],
      color: 'from-purple-500 to-purple-600',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
    {
      id: 3,
      title: t('courses.spanish.title'),
      description: t('courses.spanish.description'),
      level: t('courses.spanish.level'),
      duration: t('courses.spanish.duration'),
      price: t('courses.spanish.price'),
      features: [
        t('courses.spanish.features.grammar'),
        t('courses.spanish.features.conversation'),
        t('courses.spanish.features.culture'),
        t('courses.spanish.features.certification'),
      ],
      color: 'from-orange-500 to-orange-600',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="courses" ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-vibrant-red/10 text-vibrant-red text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 bg-vibrant-red rounded-full mr-2"></span>
            {t('courses.badge')}
          </motion.div>

          {/* Title */}
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-deep-navy mb-6">
            {t('courses.title')}
          </h2>

          {/* Description */}
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t('courses.description')}
          </p>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
              className="group"
            >
              <div className="card-elevated h-full flex flex-col overflow-hidden">
                {/* Course Header */}
                <div className={`relative p-8 bg-gradient-to-br ${course.color} text-white overflow-hidden`}>
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-repeat" style={{backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.1\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"4\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"}}></div>
                  </div>

                  {/* Floating Elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>

                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6"
                    >
                      {course.icon}
                    </motion.div>

                    {/* Course Info */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium opacity-90">{course.level}</span>
                        <span className="text-sm font-medium opacity-90">{course.duration}</span>
                      </div>
                      <h3 className="text-2xl font-heading font-bold">{course.title}</h3>
                      <p className="text-white/90 text-sm leading-relaxed">{course.description}</p>
                    </div>
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-8 flex-1 flex flex-col">
                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    <h4 className="text-lg font-heading font-semibold text-deep-navy">
                      {t('courses.features.title')}
                    </h4>
                    <ul className="space-y-3">
                      {course.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                          transition={{ duration: 0.6, delay: 0.5 + index * 0.1 + featureIndex * 0.1 }}
                          className="flex items-center space-x-3"
                        >
                          <div className="w-2 h-2 bg-vibrant-red rounded-full flex-shrink-0"></div>
                          <span className="text-gray-600 text-sm">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Price and CTA */}
                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-3xl font-heading font-bold text-deep-navy">
                          {course.price}
                        </span>
                        <span className="text-gray-500 text-sm ml-2">/month</span>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full py-4 px-6 rounded-2xl font-semibold text-white bg-gradient-to-r ${course.color} hover:shadow-lg transition-all duration-300 group`}
                    >
                      <span className="flex items-center justify-center space-x-2">
                        <span>{t('courses.cta')}</span>
                        <motion.svg
                          className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </motion.svg>
                      </span>
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-deep-navy to-midnight-blue rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-heading font-bold mb-4">
              {t('courses.bottom.title')}
            </h3>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              {t('courses.bottom.description')}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-deep-navy"
            >
              {t('courses.bottom.cta')}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Courses;