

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
                <h1>Project 1</h1>
            </div>
            
            <WavyMenu className="w-270% h-190%" pathclass="wavy-menu2">
                <ul className='flex flex-col items-center gap-4'>

                <h2>I will walk you through how the documents achieve the following outcomes:</h2>

                <p className='text-left w-190'>-Multiple Literacies & Goal Setting. Students will be able to demonstrate how they marshal/leverage their multiple literacies (e.g. speaking, listening, reading, multilingual writing, translating, multimodality, etc.) to support their writing processes.</p>
                <p className='text-left w-190'>-Decision Making & Production. Students will be able to produce writing that demonstrates their ability to navigate choices and constraints when writing for specific audiences, genres, and purposes.</p>
                <p className='text-left w-190'>-Variation across Contexts. Students will be able to identify, analyze, and reflect on variation in rhetorical and linguistic patterns, including their own, from a range of contexts (e.g cultural, digital, workplace, and/or academic). </p>
                <p className='text-left w-190'>-Writing Processes & Adaptation. Students will be able to describe and reflect on writing processes in order to flexibly adapt them to support their goals.</p>
                <p className='text-left w-190'>-Revision. Students will be able negotiate differences in and act with intention on feedback from readers when drafting, revising, and editing their writing.</p>


                </ul>
            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                <ul className='flex flex-col items-center gap-4'>

                <h2>Initial Draft</h2>
                
                <div className='w-200 h-100'>
                    <PDFLoader fileName='Project1.pdf' className="rounded-[40px] shadow-lg"/>
                </div>

                <WavyMenu className="w-270% h-190%" pathclass="wavy-menu2">
                    <ul className='flex flex-col items-center gap-4'>

                    <p2 className='text-center w-190'>GOAL. This was my initial observation of the Engineering building 2's atrium. I choose this space because of the unique design and how the strong rhetoric. I was able to achieve my goal of recognizing the rhetoric in the space and put it into my writing by referencing Doug Downs and physically observing the space.</p2>

                    </ul>
                </WavyMenu>

                </ul>
            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                <ul className='flex flex-col items-center gap-4'>

                <h2>Data Collection Log</h2>
                
                <div className='w-200 h-100'>
                    <PDFLoader fileName='DataCollectionLog.pdf' className="rounded-[40px] shadow-lg"/>
                </div>

                <WavyMenu className="w-270% h-190%" pathclass="wavy-menu2">
                    <ul className='flex flex-col items-center gap-4'>

                    <p2 className='text-center w-190'>VARIATION. This was my data collection log which I used to pick my claims. I thought choosing my claims would be difficult but turned out to be quite easy by referencing my initial obersvations. The claims helped me analyze different rhetoric in the space I initially oberserved but didn't give much thought to.</p2>

                    </ul>
                </WavyMenu>

                </ul>
            </WavyMenu>

            
            <h2>My MP1 Goals: </h2>
            <p className='text-center w-190'>I'm excited to learn how to express my ideas and learn how to spot rhetoric in real spaces.</p>
            
            <WavyMenu className="w-270% h-190%">
                <h2>Initial drafting MP1</h2>
                <br></br>
                <ul className='flex flex-row gap-4'>

                
                <div className='img-wrapper right-5 top-1/2 w-100 h-150 rounded-[40px] shadow-lg'>
                    <img src='./docs/DraftingClassMeeting5MP1.jpg'></img>
                </div>

                <div className='left-5 top-1/2 w-100 h-150'>
                    
                    <WavyMenu className="w-270% h-150" pathclass="wavy-menu2">
                        <ul className='flex flex-col items-center gap-4'>

                        <p2 className='text-center'>GOAL. This first draft allowed me to zone in on what my writing should focus on and begin brainstorming how I would describe the different rhetorics in the space.</p2>
                        <br></br>
                        <p2 className='text-center'>A3. I went into my first draft with the intention to begin expressing my first claim. I chose my first claim in class and later drafted my first claim in one sitting. My goals led me like a path to understanding what parts of my draft are most important to focus on.</p2>


                        </ul>
                    </WavyMenu>
                    
                </div>

               
                </ul>
            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                <ul className='flex flex-col items-center gap-4'>

                <h2>More drafting of MP1: Citing Sources</h2>
                
                <div className='w-200 h-100'>
                    <PDFLoader fileName='MP1CitingSources.pdf' className="rounded-[40px] shadow-lg"/>
                </div>

                <WavyMenu className="w-270% h-190%" pathclass="wavy-menu2">
                    <ul className='flex flex-col items-center gap-4'>

                    <p2 className='text-center w-190'>GOAL. This is my second draft in which I used evidence to back my claim. This allowed me to continue understanding how to describe rhetoric and tie it to a citation.</p2>

                    <p2 className='text-center w-190'>A3. My second draft led me to make revisions on how I incorporated evidence to better support my claim. I stayed with my claim as it discusses the rhetoric that stood out the most to me when I made my observations of my chosen space the most.</p2>


                    </ul>
                </WavyMenu>



                </ul>
            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                <ul className='flex flex-col items-center gap-4'>

                <h2>First Peer Review Draft MP1</h2>
                
                <div className='w-200 h-100'>
                    <PDFLoader fileName='MP1PeerReviewDraft.pdf' className="rounded-[40px] shadow-lg"/>
                </div>

                <WavyMenu className="w-270% h-190%" pathclass="wavy-menu2">
                    <ul className='flex flex-col items-center gap-4'>

                    <p2 className='text-center w-190'>VARIATION. This was my first peer review draft in which other peers were able to analyze my writing and provide me with pointers on how to improve. I learned that the description of a space is a key detail when it comes to describing its rhetoric. I thought implementing this might be a challenge before realizing I had been doing this in my previous writing assignments for this project all along.</p2>

                    <p2 className='text-center w-190'>A3. My first peer reviewed draft made me realize that without a detailed description of my chosen space, my claims made little sense. This is what made me revise and rewrite my intro paragraph to ensure the rest of my paper made sense.</p2>


                    </ul>
                </WavyMenu>



                </ul>
            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                <h2>Initial feedback and revision plan for MP1</h2>
                <br></br>
                <ul className='flex flex-col items-center gap-4'>

                
                <div className='img-wrapper w-100 h-150 rounded-[40px] shadow-lg'>
                    <img src='./docs/MP1Feedback.jpg'></img>
                </div>

               
                </ul>
            </WavyMenu>


            <WavyMenu className="w-270% h-190%">
                <ul className='flex flex-col items-center gap-4'>

                <h2>Drafting second claim for MP1</h2>
                
                <div className='w-200 h-100'>
                    <PDFLoader fileName='MP1SecondClaimDraft2.pdf' className="rounded-[40px] shadow-lg"/>
                </div>

                <WavyMenu className="w-270% h-190%" pathclass="wavy-menu2">
                    <ul className='flex flex-col items-center gap-4'>

                    <p2 className='text-center w-190'>PRODUCTION. This is my second draft with my second claim. This allowed me to continue my goal of expressing and obersvering rhetoric by tying 2 observations of rhetoric together by creating a continuous paper.</p2>

                    <p2 className='text-center w-190'>A3. My second draft is where I first wrote my second claim. This is where I had to decide how to connect it to my first claim in a way that flowed.</p2>


                    </ul>
                </WavyMenu>



                </ul>
            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                <ul className='flex flex-col items-center gap-4'>

                <h2>Peer Review Draft 2</h2>
                
                <div className='w-200 h-100'>
                    <PDFLoader fileName='MP1PeerReviewDraft.pdf' className="rounded-[40px] shadow-lg"/>
                </div>

                <WavyMenu className="w-270% h-190%" pathclass="wavy-menu2">
                    <ul className='flex flex-col items-center gap-4'>

                    <p2 className='text-center w-190'>PRODUCTION. My second peer reviewed draft allowed others to provide me with feedback on creating a smooth transition between different interpretations of rhetoric. What I realized is my flow didn't make sense when jumping between claim 1 and 2. I feared I may have to rewrite the paper, but I realized simply moving my second claim before my first made the paper make sense again in the way I imagined it to.</p2>

                    <p2 className='text-center w-190'>A3. This draft made me realize how my second claim didn't make sense; discussing why the space made me feel isolated before explaining the initial rhetoric of the space did not flow well for my paper, leading me to restructure and place my second claim before my first.</p2>


                    </ul>
                </WavyMenu>



                </ul>
            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                <ul className='flex flex-col items-center gap-4'>

                <h2>Draft 2 Technologies</h2>
                
                <div className='w-200 h-100'>
                    <PDFLoader fileName='MP1DraftTechnologies.pdf' className="rounded-[40px] shadow-lg"/>
                </div>

                </ul>
            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                <h2>MP1 Trace</h2>
                <br></br>
                <ul className='flex flex-col items-center gap-4'>

                <div className='gap-4 flex flex-row'>
                    <div className='img-wrapper w-100 h-150 rounded-[40px] shadow-lg'>
                        <img src='./docs/MP1Tracing.jpg'></img>
                    </div>
                    <div className='img-wrapper w-100 h-150 rounded-[40px] shadow-lg'>
                        <img src='./docs/MP1QuestionsThingFromClass8.jpg'></img>
                    </div>
                </div>

                <p className='text-left w-190'>I learned how to better recognize rhetoric in the world by learning about different rhetorical appeals and then translating that into my writing by understanding rhetoric in my choosen space. Reflecting on feedback while revising in my dorm allowed me to question my thinking to better understand my observations.</p>

               
                </ul>
            </WavyMenu>

            <WavyMenu className="w-270% h-190%">
                <ul className='flex flex-col items-center gap-4'>

                <h2>Full graded draft of MP1 with reflective comments</h2>
                
                <BubbleBtn text="View" height={100} width={120}  onClick={() => window.open("https://docs.google.com/document/d/1TV4mIYTnP46iXL6mhZiu0FkwMp_tTLyr6WJnq4XMMG8/edit?usp=sharing", "_blank", "noopener,noreferrer")} />

                <p className='text-left w-190'>My comments in my draft discuss the various revisions I made where I resturctured and rewrote my intro paragraph, reagarding how I structed and ensured my claims flowed smoothly.</p>

                <p className='text-left w-190'>Acting with intention is important because it forces you to question the things you do allowing you to recognize not only the harmful things you do, but also the things you should do to benefit yourself and the people around you. This is what allowed me to question why I felt a certain way in the Engineering 2's atrium and finish this project.</p>

                <p className='text-left w-190'>I acted with intention by taking the time to understand the different kinds of rhetoric before then attempting to understand how different aspects in my chosen space contributed to its general rhetoric.</p>

                </ul>
            </WavyMenu>

            <h2>Feedback Reflection</h2>
            <p className='text-center w-190'>The feedback I recieved made me feel a little silly. The issues in my paper were so obvious the second someone pointed them out. Despite that, I wasn't able to recognize them when writing or revising on my own. My paper not first giving a description of the space made the most sense to me, it makes sense one would have difficulty understanding the vibe a supposedly has without understanding what the space looks like. This is what led me to rethink then rewrite my first paragraph to include a detailed description of my space. My second major revision of restructering my paper after realizing my second claim didn't make sense following my first claim had me stressing. I thought I might have to rewrite my entire paper before realizing moving my second claim paragraphs before my first claim paragraphs made my paper flow again.</p>



        </main>
    );
}

//items-center

export default Tab1;