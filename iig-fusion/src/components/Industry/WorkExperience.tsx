import ExternalLink from "../ExternalLink";

function WorkExperience() {
  return (
    <div>
      <h1>Work Experience</h1>
      <p>
        At the moment this is just a scratch pad of potential ideas. My priority
        will be to create opportunities to work on real projects, but without
        the onboarding/security issues that come along with client work.
      </p>
      <h2>Strengths & Difficulties Questionnaire</h2>
      <p>
        This is a personal project of{" "}
        <a href="mailto:outreach@caci.co.uk">Joe Sharp</a>. It is for a real
        local charity.
      </p>
      <ExternalLink href="https://github.com/JoeSharp/strength-difficulties-questionnaire">
        GitHub Repository
      </ExternalLink>
      <p>Potential projects</p>
      <ul>
        <li>Adding auditing</li>
        <li>Adding feedback form</li>
        <li>Experiment with GraphQL direct to PostgreSQL</li>
      </ul>
    </div>
  );
}

export default WorkExperience;
