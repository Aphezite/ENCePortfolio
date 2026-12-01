

import { useState } from 'react'

import BubbleLink from '../components/bubble-a';
import WavyMenu from '../components/menu';
import BubbleBtn from '../components/bubble-btn';
import PDFLoader from '../components/pdfloader';

function Tab1() {
    const [count, setCount] = useState(0)

    return (
        <main className='flex flex-col min-h-screen items-center gap-20 p-8 pt-60'>
            <div className='flex flex-col gap-0'>
                <h1>Project 2</h1>
            </div>
            
            <WavyMenu className="w-270% h-190%" pathclass="wavy-menu2">
                <ul className='flex flex-col items-center gap-4'>

                <h2 className='w-200'>For each artifact/document, I will walk you through how they illustrate the following learning outcomes:</h2>

                <p className='text-left w-190'>-Writing and Power. Students will be able to critically examine and act on the relationship among identity, literacy, language, and power.</p>
                <p className='text-left w-190'>-Decision Making & Production. Students will be able to produce writing that demonstrates their ability to navigate choices and constraints when writing for specific audiences, genres, and purposes.</p>
                <p className='text-left w-190'>-Variation across Contexts. Students will be able to identify, analyze, and reflect on variation in rhetorical and linguistic patterns, including their own, from a range of contexts (e.g cultural, digital, workplace, and/or academic). </p>
                <p className='text-left w-190'>-Writing Processes & Adaptation. Students will be able to describe and reflect on writing processes in order to flexibly adapt them to support their goals.</p>
                <p className='text-left w-190'>-Revision. Students will be able negotiate differences in and act with intention on feedback from readers when drafting, revising, and editing their writing.</p>


                </ul>
            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                <ul className='flex flex-col items-center gap-4'>

                <h2>Free Writing for MP2</h2>

                <p className='text-center w-190'>Identitfied what strategies were used to properly explain and educate a reader on a complicated concept in a concise manner.</p>

                <WavyMenu className="w-270% h-190%" pathclass="wavy-menu2">
                    <ul className='flex flex-col items-center gap-4'>

                    <p2 className='text-center w-190'>This is a snippet from a website that helps people understand socialism in a simple way. I then analyze how the snippet explains a commonly misunderstood concept simply. Analyzing this snippet helped me better understand how writers have to change their perspective to match that of their expected reader to help them better follow the writers throught process. My identity is highlight in my choice to choose this snippet. I am someone who is interested in economic systems and wants to learn more, who of which, this snippet was written specifically for.</p2>

                    </ul>
                </WavyMenu>

                <div className='img-wrapper w-200 h-40 rounded-[40px] shadow-lg'>
                    <img src='./docs/WhatIsCommunism.png'></img>
                </div>

                <BubbleBtn text="Visit" height={100} width={120}  onClick={() => window.open("https://www.socialism101.com/#h.gh8epsixgkij", "_blank", "noopener,noreferrer")} />

                <div className='img-wrapper w-100 h-150 rounded-[40px] shadow-lg'>
                    <img src='./docs/CommunismWritingAnaylisis.jpg'></img>
                </div>

                </ul>
            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                <h2>Interview Brainstorm</h2>
                <br></br>
                

                <ul className='flex flex-col items-center gap-4'>

                <div className='gap-4 flex flex-row'>
                    <div className='img-wrapper w-100 h-150 rounded-[40px] shadow-lg'>
                        <img src='./docs/Week101.jpg'></img>
                    </div>
                    <div className='img-wrapper w-100 h-150 rounded-[40px] shadow-lg'>
                        <img src='./docs/Week102.jpg'></img>
                    </div>
                </div>

                </ul>

                <br></br>
                <WavyMenu className="w-270% h-190%" pathclass="wavy-menu2">
                    <ul className='flex flex-col items-center gap-4'>

                    <p2 className='text-center w-190'>Here I brainstorm the kind of questions I would ask my interviewee in my interview. I had to put much thought into what exactly I wanted to learn from my interview as simply just wanting to know about how lanuage is used in professional environments is too broad. I decided to ask questions that focused on the artistic side of programming, reflecting my own personal interests and identity. This new goal for my interview allowed me to achieve my learning goal of exploring how personal expression and agency is integrated into a professional environment. When completing this assignment, I faced some resistance when brainstorming my overall goal of my interview. Realizing the goal was up to me, rather than just trying to complete a checklist for a grade made the difference. I found this freedom helped me really explore both my own and the course learning goals in a way that worked for me.</p2>

                    </ul>
                </WavyMenu>
                <br></br>

            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                <h2>Genre Analysis</h2>
                <br></br>
                <p className='text-center w-190'>When it comes to the questions we need to think of to ask our interviewee, the concept we have to cover is very specific. Therefore it is necessary to really brainstorm what kind of writing applies to different people in our lives as at the end of the day, everyone does read and write some kind of writing in their careers.</p>
                
                <ul className='flex flex-col items-center gap-4'>

                <div className='gap-4 flex flex-row'>
                    <div className='img-wrapper w-100 h-150 rounded-[40px] shadow-lg'>
                        <img src='./docs/GenreAnalysis1.jpg'></img>
                    </div>
                    <div className='img-wrapper w-100 h-150 rounded-[40px] shadow-lg'>
                        <img src='./docs/GenreAnalysis2.jpg'></img>
                    </div>
                </div>

                </ul>
                <br></br>

                <div className='w-200 h-100'>
                    <PDFLoader fileName='GenreAnalysisTechnologies.pdf' className="rounded-[40px] shadow-lg"/>
                </div>

                <br></br>
                <WavyMenu className="w-270% h-190%" pathclass="wavy-menu2">
                    <ul className='flex flex-col items-center gap-4'>

                    <p2 className='text-center w-190'>This is an assignment in which I brainstorm who I might interview and what exactly I might want to learn from the interview. I had to reflect on the things I am interested in learning. I ended up honing in on lanuage in professional environments to advance on my learning goal of how language is used to communicate across differing contexts even when the message is the same. My identity is highlighted in my choice to interview my dad who has much experience in professional software development fields, which is my target career field.</p2>

                    </ul>
                </WavyMenu>
                <br></br>


            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                <ul className='flex flex-col items-center gap-4'>

                <h2>Transcribed Quotes from Interview</h2>

                <WavyMenu className="w-270% h-190%" pathclass="wavy-menu2">
                    <ul className='flex flex-col items-center gap-4'>

                    <p2 className='text-center w-190'>Here I picked out quotes from my interview and built supporting arguments for them that would best be fit for my draft. These quotes reflect what programming is to better help readers follow the more technical discussion that follows before taking a quote that proves a sense of identity in the software development field with unique vocabulary and perferences. This whole interview reflected my personal identity and perspective of solo programming compared to team projects.</p2>

                    </ul>
                </WavyMenu>

                <p className='text-center w-190'>(No AI was used.)</p>

                <p className='text-left w-190'>Good writing changes based on who the audience is. As the writer, you have to ensure that your reader is able to follow your message and understand it the way you want them to. Computers think differently than people, when programming, my dad states "Yeah, so the developer has to be able to anticipate all the different scenarios and do all that and be able to code for that." Computers are very literal and part of coding is being able to identify the parts where a computer might get confused and making sure they still do what you, the writer, want them to do.</p>

                <p className='text-left w-190'>In the world of programming, programmers have two audiences: the computer and other developers. Both of these audiences process code differently when trying to understand what the given code is attempting to communicate, therefore, as a programmer, it is important to ensure both audiences can eaisly understand the code you write. One way my dad ensures his code is eaisly understood by other developers is by "Using easy to understand variable names, you know, so the idea being that the next developer that picks up this project knows what's going on and can easily pick up where you left off." While a computer can quickly go step by step and almost instantly understand code it is given, people are much slower to process, like solving a large math equation in their minds. By simply naming processes in a consice way, other developers can understand what portions of code does without following each step in their mind like a computer would. This is similar to how Perri Klass describes the slang used by doctors in hospitals in her paper "Learning the Language": "These special languages contribute to a sense of closeness and professional spirit among people who are under a great deal of stress." As a developer, your goal is to get a computer to do what you want, following standards so other developers can more easily understand your code, makes sure this goal doesn't take the scenic route.</p>

                <p className='text-left w-190'>Every writer has a goal in mind, the things that make writing, good writing, are contextual rules that ensure the writer achieves that goal. While working on a project, there was a task far too large for any one developer to do alone, so my dad and four others broke it down to tackle smaller pieces individually, he states "And I know when, in those areas [the other developers would use], I'll add some extra comments so that when they start working on it, they don't have to sit there scratching their heads wondering why is the code written this way, what is this doing?" Each of the developers had to make sure their piece of the task worked well with the other pieces. My dad adding small notes for other developers, made sure those developers could quickly understand how to integrate their piece without slowing down progress on the task.</p>

                </ul>
            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                
                <ul className='flex flex-col items-center gap-4'>

                <h2>Full Workshop Draft of Major Project 2</h2>

                <p className='text-center w-190'>When it comes to the questions we need to think of to ask our interviewee, the concept we have to cover is very specific. Therefore it is necessary to really brainstorm what kind of writing applies to different people in our lives as at the end of the day, everyone does read and write some kind of writing in their careers.</p>

                <div className='w-200 h-100'>
                    <PDFLoader fileName='MP2Draft1.pdf' className="rounded-[40px] shadow-lg"/>
                </div>

                <WavyMenu className="w-270% h-190%" pathclass="wavy-menu2">
                    <ul className='flex flex-col items-center gap-4'>

                    <p2 className='text-center w-190'>This is my full draft for major project 2 where I analyze the times where personal expression and agency are permitted and restricted in professional software development environments. After writing this, I better understand how much of the unique lanuages in the world are used not to exclude others but to better share ideas and work out compromises so that everyone gets an opportunity to express themselves. Coming to this realization definitely achieved my goal of forming a new understanding of language in professional environments, one I understand the least, where before this project, I thought professional language was designed to limit creativity. Now I understand the true intention is to allow for the most creativity from everyone possible.</p2>

                    </ul>
                </WavyMenu>

                </ul>
            </WavyMenu>
            
        </main>
    );
}

export default Tab1;