import React from 'react';
import Title from './Title';
import assets from '../assets/assets';
import { motion } from "motion/react"
const OurWork = () => {
    const workData = [
        {
            title: 'Mobile app marketing', description: 'We turn bold ideas into powerful digital solutions thatconnect, engage...',
            image: assets.work_mobile_app
        },
        {
            title: 'Dashboard management', description: 'We help you execute your plan and deliver results.',
            image: assets.work_dashboard_management
        },
        {
            title: 'Fitness app promotion',
            description: 'We help you create a making strategy that drives results.',
            image: assets.work_fitness_app
        }

    ]
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            transition={{ staggerChildren: 0.2 }}
            viewport={{ once: true }}
            id="our-work" className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
            <Title title='Our latest Work' desc='From strategy to execution we craft digital solution that move your business forward'>

            </Title>
            <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full'>
                {
                    workData.map((work, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index*0.2}}
                            viewport={{ once: true }}
                            key={index} className='hover:scale-105 duration-300 transition-all cursor-pointer'>
                            <img className='w-full rounded-xl' src={work.image}></img>
                            <h3 className='mt-3 mb-2 text-lg font-semibold'>{work.title}</h3>
                            <p className='text-sm opacity-60 w-5/6'>{work.description}</p>
                        </motion.div>
                    ))
                }
            </div>

        </motion.div>
    );
};

export default OurWork;