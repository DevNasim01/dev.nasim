import { useTransform, useScroll } from 'framer-motion';
import { motion } from 'framer-motion';

export default function Footer() {
  const { scrollYProgress } = useScroll();

  const width = useTransform(scrollYProgress, [0, 1], ['50%', '100%']);

  return (
    <footer className='w-full flex justify-center items-center'>
      <motion.div
        className="footer-content h-[110vh] w-full items-center bg-[#535852] rounded-t-3xl flex justify-center"
        style={{ width }}
      >
        <h1 className="text-4xl text-white font-semibold">
          Footer coming soon...
        </h1>
      </motion.div>
    </footer>
  );
}
