import { skills, /* experiences,*/ socialLinks } from "../constants";
import { Link } from "react-router-dom";
import { arrow } from "../assets/icons";
import "react-vertical-timeline-component/style.min.css";
import { projects } from "../constants";

const About = () => {
  return (
    <section className="max-container">
      <h1 className="head-text">
        Hello, I&apos;m{" "}
        <span className="sky-blue-purple-gradient_text font-semibold drop-shadow">
          Rohit
        </span>
      </h1>
      <div>
        <p className="mt-5 flex flex-col gap-3 text-slate-500">
          Frontend Developer with based in Bengaluru City.
        </p>
      </div>

      <div className="py-10 flex flex-col">
        <h3 className="subhead-text">My Skills</h3>

        <div className="mt-16 flex flex-wrap gap-12">
          {skills.map((skill) => (
            <div key={skill.name} className="block-container w-20 h-20">
              <div className="btn-back rounded-xl bg-blue-300" />
              <div className="btn-front rounded-xl flex justify-center items-center">
                <img
                  src={skill.imageUrl}
                  alt={skill.name}
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

    <div>
      <h1 className="head-text">
        My{" "}
        <span className="blue-gradient_text drop-shadow font-semibold">
          Projects
        </span>
      </h1>

      <p className="text-slate-500 mt-2 leading-relaxed">
        Throughout my academic journey, I’ve worked on several projects that 
        I hold close to my heart. If something catches your eye, feel free to 
        explore the codebase and share your ideas for further enhancements. 
        Your collaboration is highly valued!
      </p>

      <div className="flex flex-wrap my-20 gap-16">
        {projects.map((project) => (
          <div className="lg:w-[400px] w-full" key={project.name}>
            <div className="block-container w-12 h-12">
              <div className={`btn-back rounded-xl ${project.theme}`} />
              <div className="btn-front rounded-xl flex justify-center items-center">
                <img
                  src={project.iconUrl}
                  alt="threads"
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-col">
              <h4 className="text-2xl font-poppins font-semibold">
                {project.name}
              </h4>
              <p className="mt-2 text-slate-500">{project.description}</p>
              <div className="mt-5 flex items-center gap-2 font-poppins">
                <Link
                  to={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-600"
                >
                  Live Link
                </Link>
                <img
                  src={arrow}
                  alt="arrow"
                  className="w-4 h-4 object-contain"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

      <div className="py-10 flex flex-col">
        <h3 className="subhead-text text-center">My Socials</h3>

        <div className="mt-16 flex flex-wrap gap-12 justify-center">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block-container w-40 h-20 no-underline"
            >
              <div key={social.name} className="block-container w-40 h-20">
                <div className="btn-back rounded-xl bg-blue-300" />
                <div className="btn-front rounded-xl flex justify-center items-center">
                  <img
                    src={social.iconUrl}
                    alt={social.name}
                    className="w-1/2 h-1/2 object-contain"
                  />
                  <p className="font-poppins font-semibold text-blue-500">
                    {social.name}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
