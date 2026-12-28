import guy from "@app/assets/guy.png";
import { useCursorHover } from "@app/hooks/useCursorHover";
import { motion } from "motion/react";

export default function AboutMe() {
  const { handleMouseEnter, handleMouseLeave } = useCursorHover();
  return (
    <section
      className="bg-primary-black flex flex-col gap-10 px-4 py-5 sm:p-6 md:p-20 lg:flex-row lg:px-28"
      id="about"
    >
      <div className="flex-center lg:w-1/2">
        <img src={guy} alt="guy illustration" />
      </div>
      <div className="lg:w-1/2">
        <h3 className="text-primary-white mb-10 text-[28px]/[114%] tracking-tight lg:text-5xl/[117%]">
          <span className="pr-2 md:pr-4">About</span>{" "}
          <span className="font-extrabold">Me</span>
        </h3>
        <article
          className="flex flex-col gap-8 text-lg/6 text-zinc-300 lg:text-xl/7"
          onMouseEnter={() => handleMouseEnter(150)}
          onMouseLeave={() => handleMouseLeave(40)}
        >
          <motion.div
            className="flex flex-col gap-4"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, type: "spring" }}
            viewport={{ once: true }}
          >
            <p>
              My journey started with what users see and touch. I built my base in
              HTML, CSS, JavaScript and React, then took it to mobile during my
              software engineering internship at Code Celestial. There I worked
              mainly on VaahanRasid, a React Native app that's now live on the
              Play Store. My job was to make its frontend creative and
              interactive while keeping it easy to use. Shipping something real
              taught me that a good screen is only half the story, because every
              tap depends on a system behind it doing its job.
            </p>
            <ul className="list-disc pl-5">
              <li>Built interactive React Native interfaces for a published app</li>
              <li>Comfortable with TypeScript, Next.js, Redux and Tailwind</li>
            </ul>
          </motion.div>

          <motion.div
            className="flex flex-col gap-4"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 2, type: "spring" }}
            viewport={{ once: true }}
          >
            <p>
              That's what pulled me into the backend. At Smart India Hackathon
              2025, where I was a finalist, I worked on Ingres 2.0 for a Central
              Ground Water Board problem: about a decade of national groundwater
              data buried in yearly spreadsheets. I built the pipeline where an
              LLM turns a plain-English question into SQL, Postgres runs it and a
              response model explains the result. When prompting alone wasn't
              enough to keep answers informed, I added RAG to ground them. I also
              work with MongoDB on the database side and use Git and GitHub to
              track changes and manage my code. I've carried the same curiosity
              into payments and financial planning, and I'm now looking for a
              backend internship where my work makes a real system more useful and
              dependable.
            </p>
            <ul className="list-disc pl-5">
              <li>
                <strong>Ingres 2.0:</strong> turned groundwater spreadsheets into
                something you can simply ask
              </li>
              <li>
                <strong>Relay:</strong> built a Node, TypeScript and Express event
                generator to learn how payment webhooks work
              </li>
              <li>
                <strong>RetireRight AI:</strong> uses statistics to estimate your
                retirement plan's chance of success, so uncertainty becomes a
                number you can act on
              </li>
            </ul>
          </motion.div>
        </article>
      </div>
    </section>
  );
}