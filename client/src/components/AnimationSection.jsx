import arrow from '../assets/arrow.svg';
import circle from '../assets/circle.svg';
import line from '../assets/line.svg';
import mobile from '../assets/mobile.webp';
import screen from '../assets/screen.webp';
import { useNavigate } from "react-router-dom";

export default function AnimationSection() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white px-2 sm:px-4 md:px-8 py-4 text-center responsive-container flex flex-col justify-between">
      <style jsx>{`
        @keyframes scrollDown {
          0% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0);
          }
        }
        
        /* Responsive scaling for different screen sizes */
        @media (max-width: 1200px) {
          .responsive-container {
            transform: scale(0.9);
          }
        }
        
        @media (max-width: 768px) {
          .responsive-container {
            transform: scale(0.7);
          }
        }
        
        @media (max-width: 480px) {
          .responsive-container {
            transform: scale(0.5);
          }
        }
      `}</style>
                          <h1 className="text-4xl font-bold mb-8" style={{
         fontFamily: '"Open Sans", sans-serif',
         fontWeight: 500,
         fontSize: '64px',
         lineHeight: '48px',
         color: '#000000'
       }}>
         Seamless Access with privacy
       </h1>
       <p className="mb-0 mt-6" style={{
         fontFamily: '"Open Sans", sans-serif',
         fontWeight: 400,
         fontSize: '32px',
             lineHeight: '40.32px',
         color: '#878787'
       }}>
         Giving you access to your medical records, anytime, anywhere.
       </p>

      <div className="flex items-center justify-center gap-4 mb-16 -ml-24">
        {/* Left Arrow Icon with Store Text */}
        <div className="flex flex-col gap-4 items-center justify-center relative -mt-40">
          <div className="w-126 h-126 rounded-full flex items-center justify-center">
            <img src={arrow} alt="arrow icon" className="w-88 h-88" />
          </div>
                     {/* Store Text - positioned just below the arrow animation */}
           <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-8">
             <h2 style={{
               fontFamily: '"Open Sans", sans-serif',
               fontStyle: 'normal',
               fontWeight: 500,
               fontSize: '36px',
               lineHeight: '54px',
               color: '#000000'
             }}>
               Store
             </h2>
             <p style={{
               fontFamily: '"Open Sans", sans-serif',
               fontStyle: 'normal',
               fontWeight: 200,
               fontSize: '22px',
               lineHeight: '30px',
               color: '#A7A7A7',
               marginTop: '8px',
               maxWidth: '260px',
               textAlign: 'center',
               wordBreak: 'normal',
               whiteSpace: 'normal'
             }}>
               Effortlessly organize your medical records with just one click—both digital and physical documents securely stored in one place.
             </p>
           </div>
        </div>

        {/* Middle Circle */}
        <div className="relative flex flex-col items-center justify-center -ml-8 mt-24">
          <img src={circle} alt="circle" className="w-96 h-96" />
          {/* We do the work text below circle */}
          <div className="mt-20">
            <h2 style={{
              fontFamily: '"Open Sans", sans-serif',
              fontStyle: 'normal',
              fontWeight: 500,
              fontSize: '36px',
              lineHeight: '54px',
              color: '#000000'
            }}>
              We do the work
            </h2>
            <p style={{
              fontFamily: '"Open Sans", sans-serif',
              fontStyle: 'normal',
              fontWeight: 200,
              fontSize: '22px',
              lineHeight: '30px',
              color: '#A7A7A7',
              marginTop: '8px',
              maxWidth: '300px',
              textAlign: 'center'
            }}>
              Let our technology seamlessly manage backend tasks for efficient medical record organization.
            </p>
          </div>
        </div>


        {/* Right Phone UI */}
        <div className="flex flex-col gap-4 items-center justify-center relative -mt-16 ml-16">
          <div className="w-126 h-126 rounded-full flex items-center justify-center mb-16 relative">
            <img 
              src={mobile} 
              alt="mobile app" 
              className="w-80 h-80 object-contain" 
              style={{ 
                zIndex: 1,
                width: 'min(20vw, 320px)',
                height: 'min(20vw, 320px)'
              }} 
            />
            <img 
              src={screen} 
              alt="app screen" 
              className="absolute object-cover"
              style={{
                width: 'calc(min(20vw, 320px) * 0.47)', // 47% of phone width
                height: 'calc(min(20vw, 320px) * 0.95)', // 95% of phone height
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                borderRadius: 'min(1.25vw, 20px)',
                zIndex: 5
              }}
            />
          </div>
          {/* Access Text - positioned just below the mobile animation */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-8" style={{ width: 'max-content', maxWidth: '600px' }}>
            <h2 style={{
              fontFamily: '"Open Sans", sans-serif',
              fontStyle: 'normal',
              fontWeight: 500,
              fontSize: '36px',
              lineHeight: '54px',
              color: '#000000',
              whiteSpace: 'nowrap',
              textAlign: 'center',
              width: '100%'
            }}>
              Get Timeline
            </h2>
            <p style={{
              fontFamily: '"Open Sans", sans-serif',
              fontStyle: 'normal',
              fontWeight: 200,
              fontSize: '22px',
              lineHeight: '30px',
              color: '#A7A7A7',
              marginTop: '8px',
              maxWidth: '300px',
              textAlign: 'center',
              wordBreak: 'normal',
              whiteSpace: 'normal'
            }}>
              Organize your medical records effortlessly with our timeline, ensuring you never worry about them again. Streamline your health journey with ease.
            </p>
          </div>
        </div>
      </div>

      <button
        className="mt-12 mb-2 mx-auto w-full max-w-xs px-6 py-3 bg-blue-600 text-white text-base sm:text-lg font-semibold rounded-xl shadow hover:bg-blue-700 transition"
        onClick={() => navigate("/dashboard")}
      >
        Document AI
      </button>
    </div>
  );
} 