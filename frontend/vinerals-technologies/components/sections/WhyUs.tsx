'use client';

import { motion } from 'framer-motion';
import { Building2, Handshake, Landmark, MessageCircle, Shield, Zap } from 'lucide-react';
import Section from '@/components/ui/Section';
import { FeatureCard } from '@/components/ui/Card';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';
import { useLocale } from '@/hooks/useLocale';
import { COPY } from '@/content/copy';

const iconMap = {
  Building:   Building2,
  Landmark:   Landmark,
  MessageCircle: MessageCircle,
  Handshake:  Handshake,
  Zap:        Zap,
  Shield:     Shield,
};

/**
 * WhyUs — set as an essayistic spread. Title sits left, body grid
 * right. Each principle is a numbered manuscript note, no card.
 */
const WhyUs = () => {
  const { whyUs } = COPY[useLocale()];
  const features = whyUs.list.map((feature) => {
    const IconComponent = iconMap[feature.icon as keyof typeof iconMap] || Building2;
    return {
      icon: <IconComponent />,
      title: feature.title,
      description: feature.description,
    };
  });

  return (
    <Section background="white" paddingY="lg">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={staggerContainer}
        className="grid md:grid-cols-12 gap-x-10 gap-y-12"
      >
        {/* Title block — sticky in essayistic gutter */}
        <motion.div variants={fadeInUp} className="md:col-span-4 md:sticky md:top-32 md:self-start">
          <span className="eyebrow mb-4 md:mb-6 block">IV · Pourquoi</span>
          <h2 className="section-headline mb-4 md:mb-6">
            {whyUs.title}
          </h2>
          <p className="lead-text max-w-[36ch]">
            {whyUs.body}
          </p>
        </motion.div>

        {/* Principles list */}
        <motion.div
          variants={staggerContainer}
          className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 md:gap-y-14"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <FeatureCard {...feature} index={index} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default WhyUs;
