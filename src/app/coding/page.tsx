'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import SectionHeader from '@/components/SectionHeader';
import type { GalleryItem } from '@/components/GalleryGrid';
import EkruProject from '@/components/EkruProject';
import UnveilScreenshots from '@/components/UnveilScreenshots';
import portfolioData from '@/data/portfolio-data.json';
import Link from 'next/link';

const CODING_PROJECTS = [
    {
        title: 'Ordinals Game Site',
        url: 'https://ordinal.thejake.design/',
        description: 'Interactive web-based ordinals experience',
        tech: ['Web', 'Interactive'],
    },
    {
        title: 'Gemeos Game Site',
        url: 'https://gemeos.thejake.design/',
        description: 'Gemeos gaming experience',
        tech: ['Web', 'Game'],
    },
    {
        title: 'Pokemon Game Site',
        url: 'https://24.thejake.design/poke/',
        description: 'Pokemon-themed interactive game',
        tech: ['Web', 'Game'],
    },
];

export default function CodingPage() {
    const codingImages: GalleryItem[] = portfolioData.sections.find((s) => s.slug === 'coding')
        ?.items.filter((item) => item.type === 'image') ?? [];

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <SectionHeader
                title="Coding"
                subtitle="Interactive web projects & experiments"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {CODING_PROJECTS.map((project, i) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                        <Link
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block p-8 rounded-2xl glass hover:bg-white/90 transition-all duration-500 hover:shadow-[0_8px_30px_rgba(99,102,241,0.1)] hover:border-indigo-200 h-full card-hover"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                                    {project.title}
                                </h3>
                                <span className="text-gray-300 group-hover:text-indigo-500 transition-colors text-lg">
                                    ↗
                                </span>
                            </div>
                            <p className="text-gray-400 text-sm mb-6">{project.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((t) => (
                                    <span
                                        key={t}
                                        className="text-xs px-3 py-1 rounded-full bg-gray-50 text-gray-500 border border-gray-100"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>

            <EkruProject standalone />
            <UnveilScreenshots standalone />

            {codingImages.length > 0 && (
                <div className="mt-16">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8">Project Screenshots</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {codingImages.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="rounded-xl overflow-hidden border border-gray-100 shadow-sm card-hover"
                                >
                                    <Image
                                        src={item.url}
                                        alt={item.alt}
                                        width={item.width ?? 800}
                                        height={item.height ?? 600}
                                        className="w-full h-auto"
                                        loading="lazy"
                                    />
                                </motion.div>
                            ))}
                    </div>
                </div>
            )}
        </div>
    );
}
