import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button"; // Sesuaikan dengan struktur project kamu

const ShakeButton = ({ slug }: { slug: string }) => {
  return (
    <div className="fixed flex flex-col justify-center items-center bottom-6 left-1/2 transform -translate-x-1/2">
      <motion.div
        animate={{
          x: [0, -5, 5, -5, 5, 0],
        }}
        transition={{
          repeat: Infinity,
          repeatDelay: 4,
          duration: 0.6,
        }}
      >
        <Button className="rounded-3xl xl:px-8 xl:py-6 px-4 py-2 w-fit">
          <Link className="xl:text-base text-[10px]" href={`/auth/register`}>
            Join {slug} on{" "}
            <span className="font-bold">Linkedit here!</span>
          </Link>
        </Button>
      </motion.div>
    </div>
  );
};

export default ShakeButton;
