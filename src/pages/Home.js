import { ArrowUpRightFromCircleIcon, Copyright } from 'lucide-react'
import React from 'react'
// import "./home_background"
const Home = () => {
    return(
     <div className = "flex flex-col w-full lg:mt-16">
        <div className = "flex flex-col gap-2 px-2 ">
            <button className = "text-blue-500 font-bold font-Roboto bg-transparent text-sm w-4 mt-2 md:text-xl lg:text-2xl">Resources</button>
            <button className = "font-bold text-blue-500 bg-blue-200 text-sm md:w-[240px] rounded-md w-[160px] text-left md:text-xl lg:text-2xl lg:w-[280px]">Design & Photography</button>
        </div>
        <div className ="flex flex-col px-2">
         <h1 className ="text-[1.6rem] font-bold my-4 w-full lg:text-3xl">Untitled Design & Photography Journal</h1>

         <p className="text-sm font-san-serif w-full pr-4 text-justify md:w-[45rem] bg-green lg:text-xl lg:w-full">
            The Untitled UI Journal features carefully selected good works from studios, designers, architects, photographers, and creators from all around the globe. Subscribe for new posts in your ibox.</p>
        </div>
        {/* this is the section to add picture to the background */}
        <div className ="h-[30em] w-full mr-3 bg-cover bg:static bg-center mt-4 relative pb-0" 
           style = {{backgroundImage:"url('/imgs/home_background.jpg')"}}>
            {/* <img src = "/home_background.jpg" alt = "background"/> */}
            <div className="bg-black opacity-50 w-full h-full absolute">
                {/* this div goves the background image an illusion of blurness to reduce the brightness */}
            </div>
            <div className ="w-full absolute top-[8em] md:text-center text-sm mr-0 lg:h-[19rem] lg:bottom-0 lg:mt-14" > 
                <h1 className ="text-[1.1rem] mt-7 font-bold text-white font-serif tracking-widest ml-5 justify-center md:text-xl lg:text-2xl ">
                    Sophia Mesabhi from United Ventures on Sustainable and <br/> Profitable Growth & What We Can Learn From the Gumroad Mess 
                </h1>
                {/* first layer */}
                <div className ="flex flex-col w-full">
                    {/* second sub layer */}
                    <div className ="flex flex-row w-full h-[120px] justify-between ml-2 mt-2 px-4 pr-8">
                        
                            <div className = "gap-2 flex flex-col ml-0 text-center mt-9">
                                <p className="text-white text-sm font-semibold mb-0">Written By</p>
                                <div className = "flex flex-row gap-4 justify-center mt-0 items-center">
                                    <img src = "/imgs/post_author.jpg" alt = "author-name" className = "w-5 rounded-full mt-[-5px] md:w-8"/>
                                    <p className="text-white text-sm">Frankie Sullivan </p>
                                </div>
                            </div>
                            <div className = "flex flex-col gap-2 mt-9">
                                <p className="text-white text-sm">Published on</p>
                                <p className="text-white text-sm">10 April 2025 </p>
                            </div>
                    </div>
                    {/* this section contain the named [file under] */}
                    <div className="flex flex-col w-full mt-4 justify-left ml-3 lg:mx-0 ">
                        <p className="text-sm text-white font-bold pl-4 text-left lg:text-right lg:px-6 lg:pr-20">File under</p>
                        <div className="flex flex-row gap-3 m-1 mt-3 w-full lg:justify-end lg:ml-0 lg:px-6">
                            <p className="text-sm text-white border border-y-white shadow-sm   p-1 rounded-2xl">Design</p>
                            <p className="text-sm text-white border border-y-white shadow-sm p-1 rounded-2xl">Retail</p>
                            <p className="text-sm text-white border border-y-white shadow-sm  p-1 rounded-2xl">Interviews</p>
                            <p className="text-sm text-white border border-y-white shadow-sm  p-1 rounded-2xl">12 mins read</p>
                        </div>
                    </div>     
                    
                </div>
            </div>
        </div> 

         {/* second section of the home page */}
        <section className ="flex flex-col mt-10">
            <div className ="flex flex-col gap-2 lg:flex-row lg:justify-between">
                <p className="px-5 font-sanserif text-lg md:text-xl lg:text-2xl">Featured blog post</p>
                <p className ="hidden lg:flex px-5 lg:text-blue-500">View all post</p>
            </div>
            {/* blog section */}
            <div className="mx-5 lg:mr-0 lg:grid lg:grid-cols-3 gap-5">
                <div className="flex flex-col mt-6">
                    {/* img div */}
                    <div className ="w-full h-[200px] md:h-[400px] lg:h-[250px]">
                        {/* main img is coming here */}
                    <img src ="/imgs/demi_photographer.jpeg" alt = "demi-post" className ="w-full h-full"/>
                    </div>
                    <div className="mt-6 px-2 relative">
                        <p className="text-md font-semibold font-serif w-[17rem] tracking-wide mb-2 
                        md:w-[29rem] md:text-lg lg:w-[18rem]">Interview with Photographer & UI Designers, Viola LeBlanc</p>
                        <ArrowUpRightFromCircleIcon className="absolute right-0 top-0 size-5"/>
                        <p className="text-[0.7rem] font-roboto mb-1 md:text-sm">Viola LeBlanc is a Photographer & UI Designers from New York She has worked with Spotify, Nike, Chews, Makr and Square, Mia de Silver sat down with ... </p>
                        <div className="flex flex-row gap-3 items-center">
                            <img src ="/imgs/demi.jpg" alt = "demi" className="w-4 rounded-full md:w-6"/>
                            <p className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">Demi Wilkinson</p>
                            <li className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">16 Jan 2025</li>  
                        </div>
                    </div>

                </div>
                <div className="flex flex-col mt-6">
                    {/* img div */}
                    <div className ="w-full h-[200px] border border-white bg-red-500 md:h-[400px] lg:h-[250px]">
                        {/* main img is coming here */}
                    <img src ="/imgs/candice_develop.jpeg" alt = "candance-post" className ="w-full h-full"/>
                    </div>
                    <div className="mt-6 px-2 relative">
                        <p className="text-md font-semibold font-serif w-[17rem] tracking-wide mb-2 
                        md:w-[29rem] md:text-lg lg:w-[18rem]">Improve Your Design Skil: Develop an "Eye" for Design</p>
                        <ArrowUpRightFromCircleIcon className="absolute right-0 top-0 size-5"/>
                        <p className="text-[0.7rem] font-roboto mb-1 md:text-sm">The design indeustry is constantly involving, but good designs are timeless. Learn how to quickly develop an "eye" UI design and improve your skills in ... </p>
                        <div className="flex flex-row gap-3 items-center">
                            <img src ="/imgs/demi.jpg" alt = "demi" className="w-4 rounded-full md:w-6"/>
                            <p className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">Candance Wu</p>
                            <li className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">15 Jan 2025</li>  
                        </div>
                    </div>

                </div>
                <div className="flex flex-col mt-6">
                    {/* img div */}
                    <div className ="w-full h-[200px] border border-white bg-red-500 md:h-[400px] lg:h-[250px]">
                        {/* main img is coming here */}
                    <img src ="/imgs/lana_perfection.jpeg" alt = "lana-post" className ="w-full h-full"/>
                    </div>
                    <div className="mt-6 px-2 relative">
                        <p className="text-md font-semibold font-serif w-[17rem] tracking-wide mb-2 
                        md:w-[29rem] md:text-lg lg:w-[18rem]">A Relentless Pursuit of Perfection in Product Design </p>
                        <ArrowUpRightFromCircleIcon className="absolute right-0 top-0 size-5"/>
                        <p className="text-[0.7rem] font-roboto mb-1 md:text-sm">"I began to notice a sharp contrast between well-made, crafted product and poorly made ones, and a greater distinction between the...</p>
                        <div className="flex flex-row gap-3 items-center">
                            <img src ="/imgs/demi.jpg" alt = "demi" className="w-4 rounded-full md:w-6"/>
                            <p className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">Lana Steiner</p>
                            <li className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">18 Jan 2025</li>  
                        </div>
                    </div>

                </div>
                <div className="hidden lg:flex flex-col mt-6">
                    {/* img div */}
                    <div className ="w-full h-[200px] border border-white bg-red-500 md:h-[400px] lg:h-[250px]">
                        {/* main img is coming here */}
                    <img src ="/imgs/Phoenix_history.jpeg" alt = "phonix-post" className ="w-full h-full"/>
                    </div>
                    <div className="mt-6 px-2 relative">
                        <p className="text-md font-semibold font-serif w-[17rem] tracking-wide mb-2 
                        md:w-[29rem] md:text-lg lg:w-[18rem]">A Contiually Unfolding History - Made By Hand</p>
                        <ArrowUpRightFromCircleIcon className="absolute right-0 top-0 size-5"/>
                        <p className="text-[0.7rem] font-roboto mb-1 md:text-sm">A single building occupies the hillside at Hillview, a historic 240-hectares former sheep farm on Tasmania's Bruny Island. The much-louded work of Made by Han...</p>
                        <div className="flex flex-row gap-3 items-center">
                            <img src ="/imgs/demi.jpg" alt = "demi" className="w-4 rounded-full md:w-6"/>
                            <p className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">Phoenix Baker</p>
                            <li className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">19 Jan 2025</li>  
                        </div>
                    </div>

                </div>
                <div className="hidden lg:flex flex-col mt-6">
                    {/* img div */}
                    <div className ="w-full h-[200px] border border-white bg-red-500 md:h-[400px] lg:h-[250px]">
                        {/* main img is coming here */}
                    <img src ="/imgs/natali_remote.jpeg" alt = "natali-post" className ="w-full h-full"/>
                    </div>
                    <div className="mt-6 px-2 relative">
                        <p className="text-md font-semibold font-serif w-[17rem] tracking-wide mb-2 
                        md:w-[29rem] md:text-lg lg:w-[18rem]">How Remote Collaboration Makes Us Better Designers</p>
                       <ArrowUpRightFromCircleIcon className="absolute right-0 top-0 size-5"/>
                        <p className="text-[0.7rem] font-roboto mb-1 md:text-sm">Collaboration an make our team stronger, and our individual designs better. Remote work has brought new challenges to remote collaboration, but...</p>
                        <div className="flex flex-row gap-3 items-center">
                            <img src ="/imgs/demi.jpg" alt = "demi" className="w-4 rounded-full md:w-6"/>
                            <p className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">Natali Craig</p>
                            <li className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">14 Jan 2025</li>  
                        </div>
                    </div>

                </div>
                <div className="hidden lg:flex flex-col mt-6">
                    {/* img div */}
                    <div className ="w-full h-[200px] border border-white bg-red-500 md:h-[400px] lg:h-[250px]">
                        {/* main img is coming here */}
                    <img src ="/imgs/natali_books.jpeg" alt = "natali-post" className ="w-full h-full"/>
                    </div>
                    <div className="mt-6 px-2 relative">
                        <p className="text-md font-semibold font-serif w-[17rem] tracking-wide mb-2 
                        md:w-[29rem] md:text-lg lg:w-[18rem]">Best Books on Scaling Your Early-Stage Startup </p>
                        <ArrowUpRightFromCircleIcon className="absolute right-0 top-0 size-5"/>
                        <p className="text-[0.7rem] font-roboto mb-1 md:text-sm">This collection of best books for scaling your startup are packed with full valuable and actionable advice to take your business to the next...</p>
                        <div className="flex flex-row gap-3 items-center">
                            <img src ="/imgs/demi.jpg" alt = "demi" className="w-4 rounded-full md:w-6"/>
                            <p className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">Natali Craig</p>
                            <li className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">14 Jan 2025</li>  
                        </div>
                    </div>

                </div>
                <div className=" hidden lg:flex flex-col mt-6">
                    {/* img div */}
                    <div className ="w-full h-[200px] border border-white bg-red-500 md:h-[400px] lg:h-[250px]">
                        {/* main img is coming here */}
                    <img src ="/imgs/frankie_business.jpeg" alt = "frankie-post" className ="w-full h-full"/>
                    </div>
                    <div className="mt-6 px-2 relative">
                        <p className="text-md font-semibold font-serif w-[17rem] tracking-wide mb-2 
                        md:w-[29rem] md:text-lg lg:w-[18rem]">How To Run A Successful Business With Your Partner</p>
                        <ArrowUpRightFromCircleIcon className="absolute right-0 top-0 size-5"/>
                        <p className="text-[0.7rem] font-roboto mb-1 md:text-sm">Starting a business with your spouse or significant other is an exciting but delicate process and require a great deal of faith. We spoke to dozen of Successful... </p>
                        <div className="flex flex-row gap-3 items-center">
                            <img src ="/imgs/demi.jpg" alt = "demi" className="w-4 rounded-full md:w-6"/>
                            <p className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">Frankie Sullivan</p>
                            <li className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">12 Jan 2025</li>  
                        </div>
                    </div>

                </div>
                <div className=" hidden lg:flex lg:flex-col lg:mt-6">
                    {/* img div */}
                    <div className ="w-full h-[200px] border border-white bg-red-500 md:h-[400px] lg:h-[250px]">
                        {/* main img is coming here */}
                    <img src ="/imgs/Candace_food.jpeg" alt = "candance-post" className ="w-full h-full"/>
                    </div>
                    <div className="mt-6 px-2 relative">
                        <p className="text-md font-semibold font-serif w-[17rem] tracking-wide mb-2 
                        md:w-[29rem] md:text-lg lg:w-[18rem]">Why Food Matters - Disease, Prevention & Treatment</p>
                        <ArrowUpRightFromCircleIcon className="absolute right-0 top-0 size-5"/>
                        <p className="text-[0.7rem] font-roboto mb-1 md:text-sm">Eating more plants and less meat as been tied to a longer life and a reduce risk of cardiovascular disease in a new study, with a 16% lower risk of cardis... </p>
                        <div className="flex flex-row gap-3 items-center">
                            <img src ="/imgs/demi.jpg" alt = "demi" className="w-4 rounded-full md:w-6"/>
                            <p className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">Candance Wu</p>
                            <li className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">12 Jan 2025</li>  
                        </div>
                    </div>

                </div>
                <div className=" hidden lg:flex lg:flex-col lg:mt-6">
                    {/* img div */}
                    <div className ="w-full h-[200px] border border-white bg-red-500 md:h-[400px] lg:h-[250px]">
                        {/* main img is coming here */}
                    <img src ="/imgs/natali_conversation.jpeg" alt = "natali-post" className ="w-full h-full"/>
                    </div>
                    <div className="mt-6 px-2 relative">
                        <p className="text-md font-semibold font-serif w-[17rem] tracking-wide mb-2 
                        md:w-[29rem] md:text-lg lg:w-[18rem]">Conversations with London Makr & Co.</p>
                        <ArrowUpRightFromCircleIcon className="absolute right-0 top-0 size-5"/>
                        <p className="text-[0.7rem] font-roboto mb-1 md:text-sm">We sat down with London's fast-growing brand and product design studio, Makr & Co, to find out how they've used Untitled UI to 2x their revenue</p>
                        <div className="flex flex-row gap-3 items-center">
                            <img src ="/imgs/demi.jpg" alt = "demi" className="w-4 rounded-full md:w-6"/>
                            <p className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">Natali Craig</p>
                            <li className="text-TimesNewRoman text-[0.6rem] font-semibold md:text-sm">10 Jan 2025</li>  
                        </div>
                    </div>

                </div>
                
                
                
            </div>

        </section>

        <section className=' hidden lg:flex flex-col w-full mt-[6rem] pl-6'>
            {/* third section using the div */}
            
            <div>
                {/* company logo */}
                <img src='' alt='compamy ogo'/>
            </div>
            <div className='flex flex-row items-center justify-between px-10'>
                <div className='flex flex-col gap-4  '>
                    {/* lets get something doing */}
                    <h2 className='font-bold text-2xl'>Let's get started doing something great</h2>
                    <p>Join over 4000+ startups growing with Untitled</p>   
                </div>
                <button className ="
                    w-[120px] h-8 bg-blue-200 text-blue-700 text-[1rem] px-3 py- 2 flex items-center justify-left md:justify-center ml-5 rounded-xl font-bold hover:text-white">
                        Get started
                </button>
            </div>

            <div className='flex flex-row gap-14 pl-10 mt-8'>
                {/* dis that contails the list */}
                <div className='flex flex-col gap-2 font-semibold'>
                    {/* dis that contails the list */}
                  
                   <h3 className='text-sm font-light'>Product</h3>
                   <p className=''>Overview</p>
                   <p className=''>Features</p>
                   <p className=''>Solutions <span className='text-blue-800 ml-2 bg-blue-200 rounded-md'> New</span></p>
                   <p className=''>Tutorials</p>
                   <p className=''>Pricing</p>
                   <p className=''>Releases</p>
                
                </div>

                <div className='flex flex-col gap-2 font-semibold'>
                    <h3 className='text-sm font-light'>Company</h3>
                    <p>About us</p>
                    <p>Careers</p>
                    <p>Press</p>
                    <p>News</p>
                    <p>Media Kit</p>
                    <p>Contact</p>
                </div>

                <div className='flex flex-col gap-2 font-semibold'>
                     <h3 className='text-sm font-light'>Resources</h3>
                     <p>Features</p>
                     <p>Careers</p>
                     <p>Newsletter</p>
                     <p>Enterprise</p>
                     <p>Linkdln</p>
                     <p>Privacy</p>
                </div>

                <div className='flex flex-col gap-2 font-semibold'>
                    <h3 className='text-sm font-light'>Resources</h3>
                     <p>Blog <span className='text-[0.5rem text-blue-800]'>New</span></p>
                     <p>Newsletter</p>
                     <p>Events</p>
                     <p>Help center</p>
                    <p>Tutorials</p>
                    <p>Support</p>
                </div>

                <div className='flex flex-col gap-2 font-semibold'>
                    <h3 className='text-sm font-light'>Used cases</h3>
                    <p>Startup</p>
                    <p>Enterprise</p>
                    <p>Government</p>
                    <p>Saas center</p>
                    <p>Marketplaces</p>
                    <p>Ecommerce</p>
                </div>

                <div className='flex flex-col gap-2 font-semibold'>
                    <h3 className='text-sm font-light'>Social</h3>
                    <p>Twitter</p>
                    <p>Linkdln</p>
                    <p>Facebook</p>
                    <p>GitHub</p>
                    <p>AngelList</p>
                    <p>Dribble</p>
                </div>

                <div className='flex flex-col gap-2 font-semibold'>
                    <h3 className='text-sm font-light'>Legal</h3>
                    <p>Terms</p>
                    <p>Privacy</p>
                    <p>Cookies</p>
                    <p>Licenses</p>
                    <p>Settings</p>
                    <p>Contact</p>
                </div>

            </div>
        </section>

        <footer className='flex flex-col gap-4 text-sm mb-2 mt-10 lg:flex-row justify-between px-7 lg:my-12 '>
            <div className='flex flex-row '>
                <img src='' alt='company-image'/>
                <h3>Untitled UI</h3>
            </div>
           <div className='flex'>
             <Copyright/>
             <span>2025 Untitled UI, All rights reserved</span>
           </div>
        </footer>
        
     </div>
    
    )
}

export default React.memo(Home)