import { motion } from "framer-motion";

const StreakCard = ({ streak,title }) => {

return(

<motion.div

whileHover={{scale:1.03}}

className="rounded-2xl bg-orange-500 p-5 text-white"

>

<p>

🔥 {title}

</p>

<h2 className="text-5xl font-bold mt-2">

{streak}

</h2>

<p>

{streak===1

?

"Day"

:

"Days"}

</p>

</motion.div>

);

};

export default StreakCard;