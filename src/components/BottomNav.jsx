import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHouse,
  FaFire,
  FaClipboardCheck,
} from "react-icons/fa6";

const BottomNav = () => {

  const links = [

    {
      name:"Home",
      path:"/",
      icon:<FaHouse/>
    },

    {
      name:"Dashboard",
      path:"/dashboard",
      icon:<FaFire/>
    },

    {
      name:"Day",
      path:"/day/12",
      icon:<FaClipboardCheck/>
    }

  ];

  return (

    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-white border-t flex justify-around py-3">

      {links.map((link)=>(

        <NavLink key={link.name} to={link.path}>

          {({isActive})=>(

            <motion.div

              whileTap={{
                scale:.9
              }}

              whileHover={{
                y:-3
              }}

              className={`flex flex-col items-center ${
                isActive
                  ? "text-indigo-600"
                  : "text-gray-400"
              }`}

            >

              {link.icon}

              <span className="text-xs mt-1">

                {link.name}

              </span>

            </motion.div>

          )}

        </NavLink>

      ))}

    </div>

  );

};

export default BottomNav;