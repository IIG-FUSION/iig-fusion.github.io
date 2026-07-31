import CareerFamily from "./CareerFamily";
import CurriculumArea from "./CurriculumArea";
import "./CurriculumMap.scss";

const CURRICULUM_AREAS = [
  "Algorithms and programming",
  "Data structures",
  "Data representation",
  "Computer systems",
  "Computer organisation and architecture",
  "Consequences of uses of computing",
  "Communication and networking",
  "Databases",
];

const CAREER_FAMILIES = [
  {
    name: "Software Development",
    careers: [
      "Software Engineer",
      "Web Developer",
      "Mobile App Developer",
      "Game Developer",
    ],
  },
  {
    name: "Data Science and Analytics",
    careers: [
      "Data Scientist",
      "Data Analyst",
      "Machine Learning Engineer",
      "Business Intelligence Analyst",
    ],
  },
  {
    name: "Cybersecurity",
    careers: [
      "Cybersecurity Analyst",
      "Penetration Tester",
      "Security Consultant",
      "Incident Responder",
    ],
  },
  {
    name: "IT Support and Administration",
    careers: [
      "IT Support Specialist",
      "System Administrator",
      "Network Administrator",
      "Help Desk Technician",
    ],
  },
];

function CurriculumMap() {
  return (
    <div className="relative">
      <div className="grid grid-cols-4 gap-4 mb-32">
        {CURRICULUM_AREAS.map((area) => (
          <CurriculumArea key={area} area={area} />
        ))}
      </div>

      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1200 800"
      >
        <path
          d="M200,100 C250,250 400,250 450,400"
          stroke="#3b82f6"
          strokeWidth="4"
          fill="none"
        />
      </svg>

      <div className="grid grid-cols-2 gap-6">
        {CAREER_FAMILIES.map((family) => (
          <CareerFamily
            key={family.name}
            name={family.name}
            careers={family.careers}
          />
        ))}
      </div>
    </div>
  );
}

export default CurriculumMap;
