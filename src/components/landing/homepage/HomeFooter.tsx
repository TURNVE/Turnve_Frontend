import TurnLogo from '../../../assets/images/TurnveLogo2.svg'
import { FaXTwitter, FaFacebook } from 'react-icons/fa6'
import { FiLinkedin } from 'react-icons/fi'
import { HiOutlineMail } from 'react-icons/hi'

const HomeFooter = () => {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto md:px-8 px-2 py-2 flex justify-between items-center">
        {/* Logo */}
        <div className="w-20">
          <img src={TurnLogo} alt="Turnve logo" className="w-20" />
        </div>

        {/* Social Links */}
        <div className="flex gap-3 items-center">
          <a
            href="https://x.com/TURN_2025?t=IyoYOQiR9PanCsUdALOxHA&s=09"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#485d92] text-white flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full shadow-md text-lg md:text-2xl hover:mb-0.5 transition"
          >
            <FaXTwitter />
          </a>

          <a
            href="https://www.facebook.com/profile.php?id=61581032177886"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#485d92] text-white flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full shadow-md text-lg md:text-2xl hover:mb-0.5 transition"
          >
            <FaFacebook />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#485d92] text-white flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full shadow-md text-lg md:text-2xl hover:mb-0.5 transition"
          >
            <FiLinkedin />
          </a>

          <a
            href="mailto:turn9751@gmail.com"
            className="bg-[#485d92] text-white flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full shadow-md text-lg md:text-2xl hover:mb-0.5 transition"
          >
            <HiOutlineMail />
          </a>
        </div>
      </div>
    </section>
  )
}

export default HomeFooter