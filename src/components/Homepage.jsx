import HomeMainSection from "./homePage/HomeMainSection";
import HomePageNavBar from "./homePage/HomePageNavBar";
import HomeHowItWorks from "./homePage/HomeHowItWorks";
import HomeFeatures from "./homePage/HomeFeatures";
import HomeSoicalProof from "./homePage/HomeSoicalProof";
import HomeCta from "./homePage/HomeCta";
import HomeFooter from "./homePage/HomeFooter";



   const HomePage = ()=> {
    return (
      <div className="min-h-screen bg-[#08090c] text-white font-sans">
        {<HomePageNavBar/>}
        {<HomeMainSection/>}

        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="h-px bg-white/[0.07]" />
        </div>

        {<HomeHowItWorks/>}
  
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="h-px bg-white/[0.07]" />
        </div>
  
        {<HomeFeatures/>}
  
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="h-px bg-white/[0.07]" />
        </div>

        {<HomeSoicalProof/>}
        
        {<HomeCta/>}
        
        {<HomeFooter/>}
      </div>
    );
  }


export default HomePage