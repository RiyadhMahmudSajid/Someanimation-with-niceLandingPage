import React from 'react';
import assets from '../assets/assets';
import Title from './Title';
import ServiceCard from './ServiceCard';
import { motion } from "motion/react"

const Services = () => {
    const servicesData = [
        {
            title: 'Advertisement',
            description: 'We turn bold ideas into powerful digital solution that connect, engage...',
            icon: assets.ads_icon
        },
        {
            title: 'Content Marketing',
            description: 'We help you to execute your  plan and result.',
            icon: assets.marketing_icon
        },
        {
            title: 'Content writing',
            description: 'We help you cerate a content writing ',
            icon: assets.content_icon
        },
        {
            title: 'Social Media',
            description: 'We help you build strong social media',
            icon: assets.social_icon
        }
    ]
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            transition={{ staggerChildren:0.2}}
            viewport={{once:true}}
            id='services' className='relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white '>
            <img className='absolute -top-110 -left-70 -z-1 dark:hidden' src={assets.bgImage2} alt="" />

            <Title title='How can we help?' desc='From strategy to execution, we craft digital solutions that move your business forward'></Title>
            <div className='flex flex-col md:grid grid-cols-2'>
                {
                    servicesData.map((service, index) => (
                        <ServiceCard key={index} service={service} index={index}></ServiceCard>
                    ))
                }
            </div>
        </motion.div>

    );
};

export default Services;