

import { useState } from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

import BubbleLink from '../components/bubble-a';
import WavyMenu from '../components/menu';
import BubbleBtn from '../components/bubble-btn';

function Home() {
    const [count, setCount] = useState(0)
    const navigate = useNavigate();

    return (
        <main className='flex flex-col min-h-screen items-center gap-20 p-8 pt-60'>
            <div className='flex flex-col gap-0'>
                <h1>Scott's ePortfolio!</h1>
                <h2>Here you will find my coursework for ENC 1101</h2>
            </div>

            <p2 className='text-center w-190'>AI Disclosure: No GenAI was used when completing this ePortfolio</p2>

            <WavyMenu className="w-270% h-190%">
                <ul className='flex flex-col items-center gap-4'>

                <p className='text-center w-190'>I am Scott Chiari, a first year at UCF, targetting a Computer Science degree.</p>

                <p className='text-center w-190'>Within this ePortfolio, I have recorded the course work and processes I took while exploring how language and rhetoric can be used to express oneself in varying contexts and environments.</p>

                <p className='text-center w-190'>Explore the project tabs at the top to view what I completed, explored, and learned during the course.</p>

                <BubbleBtn text="Begin" height={100} width={120}  onClick={() => navigate("/tab1")} />

                </ul>
            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                <ul className='flex flex-col items-center gap-4'>

                <h2>My goals for UCF:</h2>

                <p className='text-center w-190'>A. I wish to get into cybersecurity and make friends</p>
                <p className='text-center w-190'>B. For sharing ideas and writing reports</p>
                <p className='text-center w-190'>C. Learn how to write more professionally</p>
                <p className='text-center w-190'>D. I think it will be a very fluid course that will teach a wide variety of ways to properly share your ideas</p>

                </ul>
            </WavyMenu>

        </main>
    );
}

export default Home;