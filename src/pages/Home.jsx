import React from 'react';
import { Hero } from '../components/Hero';
import { Philosophy } from '../components/Philosophy';
import { Features } from '../components/Features';
import { Installation } from '../components/Installation';
import { JoyCalculator } from '../components/JoyCalculator';
import { Journal } from '../components/Journal';
import { History } from '../components/History';
import { FAQ } from '../components/FAQ';
import { Community } from '../components/Community';

export const Home = () => {
    return (
        <>
            <Hero />
            <Philosophy />
            <Features />
            <JoyCalculator />
            <Journal />
            <History />
            <Installation />
            <FAQ />
            <Community />
        </>
    );
};

export default Home;
