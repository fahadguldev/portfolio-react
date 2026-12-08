import Heading from './Heading';
import { motion } from 'framer-motion';
import { experience } from '../data/experience';

// Styled to match the About / Card sections.
const Experience = () => {
    return (
        <section id="experience" className="py-16 px-6 md:px-8 lg:px-32 bg-white dark:bg-background transition-colors duration-300">
            <Heading heading={"Experience"} subHeading={"Where I have been working"} />

            {experience.map((job) => (
                <div key={job.company} className="w-full max-w-7xl mx-auto">
                    <motion.div
                        className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <div>
                            <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{job.role}</h3>
                            <p className="text-gray-500 dark:text-gray-400 font-bold">{job.company} · {job.location}</p>
                        </div>
                        <span className="self-start sm:self-auto px-3 py-1 bg-gray-200 dark:bg-gray-700 text-black dark:text-gray-200 rounded-full text-xs sm:text-sm font-medium">
                            {job.period}
                        </span>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {job.products.map((product, index) => (
                            <motion.div
                                key={product.name}
                                className="flex flex-col p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:border-black dark:hover:border-gray-500 transition-all hover:shadow-xl"
                                whileHover={{ y: -5 }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: 0.1 * index }}
                                viewport={{ once: true }}
                            >
                                <div className="flex items-center gap-2 flex-wrap">
                                    <h4 className="font-bold text-xl text-gray-900 dark:text-white">{product.name}</h4>
                                    {product.lead && (
                                        <span className="px-2 py-0.5 bg-black dark:bg-white text-white dark:text-black rounded-full text-xs font-medium">
                                            Team Lead
                                        </span>
                                    )}
                                </div>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{product.type}</p>

                                <div className="mt-4 space-y-2 flex-grow">
                                    {product.points.map((point) => (
                                        <div key={point} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                                            <div className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-black dark:bg-white" />
                                            <span className="leading-snug">{point}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-1.5 mt-5">
                                    {product.stack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-md font-medium border border-gray-200 dark:border-gray-600"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            ))}
        </section>
    );
};

import SectionWrapper from './SectionWrapper';
export default SectionWrapper(Experience, "experience");
