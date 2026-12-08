import Heading from './Heading';
import { motion } from 'framer-motion';
import { FaTiktok } from 'react-icons/fa';
import { tiktok } from '../data/social';

// TikTok creator stats, styled to match the About stat cards.
const StatCard = ({ value, label, detail, index }) => (
    <motion.div
        className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:border-black dark:hover:border-gray-500 transition-all hover:shadow-xl"
        whileHover={{ y: -5 }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.05 * index }}
        viewport={{ once: true }}
    >
        <h3 className="text-3xl font-bold text-gray-800 dark:text-white text-center">{value}</h3>
        <p className="text-gray-500 dark:text-gray-400 font-bold text-center mt-1">{label}</p>
        {detail && <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2 leading-snug">{detail}</p>}
    </motion.div>
);

const SocialStats = () => {
    const max = Math.max(...tiktok.topics.map((t) => t.value));

    return (
        <section id="social" className="py-16 px-6 md:px-8 lg:px-32 bg-gray-50/50 dark:bg-background transition-colors duration-300">
            <Heading heading={"Social Media"} subHeading={"Helping students get into tech on TikTok"} />

            <div className="max-w-7xl mx-auto flex flex-col gap-10">
                {/* Profile strip */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-black dark:bg-white flex items-center justify-center">
                            <FaTiktok className="text-2xl text-white dark:text-black" />
                        </div>
                        <div>
                            <p className="text-xl font-bold text-gray-900 dark:text-white">{tiktok.handle}</p>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">
                                {tiktok.channel.map((c) => `${c.value} ${c.label.toLowerCase()}`).join(' · ')}
                            </p>
                        </div>
                    </div>
                    <a
                        href={tiktok.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-2 bg-black dark:bg-white text-white dark:text-black rounded-full text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-transform hover:scale-105 shadow-lg"
                    >
                        Follow on TikTok
                    </a>
                </div>

                {/* Last 365 days */}
                <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white text-center">Last 365 Days</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-6">{tiktok.period} · TikTok Analytics</p>
                    <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
                        {tiktok.engagement.map((s, i) => (
                            <StatCard key={s.label} {...s} index={i} />
                        ))}
                    </div>
                </div>

                {/* Impact */}
                <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white text-center">Impact, by the Numbers</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-6">Counted from real comment and DM replies, not estimated engagement</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        {tiktok.impact.map((s, i) => (
                            <StatCard key={s.label} {...s} index={i} />
                        ))}
                    </div>
                </div>

                {/* Topics */}
                <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 md:p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 w-full max-w-4xl mx-auto">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">What People Asked Me About</h3>
                    <ul className="space-y-4">
                        {tiktok.topics.map((t) => (
                            <li key={t.label} title={`${t.label}: ${t.value} questions`}>
                                <div className="flex justify-between text-sm mb-1.5">
                                    <span className="text-gray-700 dark:text-gray-300 font-medium">{t.label}</span>
                                    <span className="font-bold text-gray-900 dark:text-white">{t.value}</span>
                                </div>
                                <div className="h-2.5 rounded-full bg-gray-200 dark:bg-gray-700" aria-hidden>
                                    <motion.div
                                        className="h-2.5 rounded-full bg-black dark:bg-white"
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${(t.value / max) * 100}%` }}
                                        transition={{ duration: 0.8, ease: 'easeOut' }}
                                        viewport={{ once: true }}
                                    />
                                </div>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                        <span className="font-bold">Methodology:</span> {tiktok.methodology}
                    </p>
                </div>
            </div>
        </section>
    );
};

import SectionWrapper from './SectionWrapper';
export default SectionWrapper(SocialStats, "social");
