const ReactLink = () => (
  <a href="https://react.dev/learn" target="_blank" rel="noopener noreferrer">
    React
  </a>
);
const AngularLink = () => (
  <a href="https://angular.io/start" target="_blank" rel="noopener noreferrer">
    Angular
  </a>
);
const TypescriptLink = () => (
  <a
    href="https://www.typescriptlang.org/docs/"
    target="_blank"
    rel="noopener noreferrer"
  >
    TypeScript
  </a>
);
const RustLink = () => (
  <a
    href="https://www.rust-lang.org/learn"
    target="_blank"
    rel="noopener noreferrer"
  >
    Rust
  </a>
);
const GoLink = () => (
  <a
    href="https://go.dev/doc/tutorial/getting-started"
    target="_blank"
    rel="noopener noreferrer"
  >
    Go
  </a>
);
const JavaLink = () => (
  <a
    href="https://www.w3schools.com/java/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Java
  </a>
);
const SQLLink = () => (
  <a
    href="https://www.w3schools.com/sql/"
    target="_blank"
    rel="noopener noreferrer"
  >
    SQL
  </a>
);
const SpringBootLink = () => (
  <a
    href="https://spring.io/projects/spring-boot"
    target="_blank"
    rel="noopener noreferrer"
  >
    Spring Boot
  </a>
);
const DockerLink = () => (
  <a href="https://www.docker.com/" target="_blank" rel="noopener noreferrer">
    Docker
  </a>
);
const NginxLink = () => (
  <a href="https://www.nginx.com/" target="_blank" rel="noopener noreferrer">
    Nginx
  </a>
);
const MakeLink = () => (
  <a
    href="https://www.gnu.org/software/make/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Make
  </a>
);
const JustLink = () => (
  <a
    href="https://github.com/casey/just"
    target="_blank"
    rel="noopener noreferrer"
  >
    Just
  </a>
);

const SDQProjectLink = () => (
  <a
    href="https://github.com/JoeSharp/strength-difficulties-questionnaire"
    target="_blank"
    rel="noopener noreferrer"
  >
    Strengths and Difficulties Questionnaire
  </a>
);
const SportsDayProjectLink = () => (
  <a
    href="https://github.com/JoeSharp/sports-day"
    target="_blank"
    rel="noopener noreferrer"
  >
    Sports Day
  </a>
);

function PersonalProject() {
  return (
    <div>
      <h1>Personal Project</h1>
      <p>
        This page contains some suggestions for doing personal projects in an
        'industry relevant' way. I should disclaimer, this is a fairly narrow
        view, based on the kinds of projects I've worked on. But I think it
        would still provide a good baseline of complexity for any industry.
      </p>
      <p>
        I have created links below to some of my{" "}
        <a href="#personal-projects">personal projects</a>, which are inevitably
        incomplete, but do provide examples of everything discussed below.
      </p>
      <h2>The Stack</h2>
      <p>
        Many of our applications involve creating an interface for users to
        manage some data which is key to their business. A surprising proportion
        of my career has been taking spreadsheets they have created, and
        building systems to replace them which then impose the data controls
        that their organisation requires.
      </p>
      <p>This means that many of our applications have the same basic shape</p>
      <ul>
        <li>
          A web interface
          <p>typically written using a Framework like React or Angular</p>
        </li>
        <li>
          A service layer
          <p>
            exposing a RESTful API using a high level language like Java,
            Python, or C# (or Rust, or Go or....etc etc)
          </p>
        </li>
        <li>
          A database
          <p>typically a relational database like Postgres or MySQL</p>
        </li>
      </ul>
      <p>
        The code is typically built and deployed using Docker containers, and
        deployed to a cloud provider like AWS or Azure. The application is then
        typically deployed to a Kubernetes cluster, which manages the scaling
        and availability of the application.
      </p>
      <p>
        For a personal project, you can probably just stop at Docker and run it
        via Docker compose, but it depends on which skills you are trying to
        develop. Kubernetes is a huge topic in itself and industry teams tend to
        create platform/devops teams to look after that.
      </p>
      <h2>The User Interface</h2>
      <p>
        I have worked exclusively in React, but I know Angular is also popular.
        What I would suggest is, use TypeScript rather than vanilla JavaScript.
        This might be a 'personal preference' of mine, but I find languages
        without static typing a nightmare to work with, especially once the app
        reaches a certain size.
      </p>
      <ul>
        <li>
          Learn <ReactLink />
        </li>
        <li>
          Learn <AngularLink />
        </li>
        <li>
          Learn <TypescriptLink />
        </li>
      </ul>
      <p></p>
      <h2>The Service Layer</h2>
      <p>
        This runs on a server and provides the backend for the user interface.
        It will also communicate with the database. It enforces the{" "}
        <em>business rules</em> of the application in a centralised way.
      </p>
      <p>
        <JavaLink /> is extremely popular in goverment projects (and elsewhere)
        and the framework <SpringBootLink /> is a good choice for building
        RESTful APIs. If you are looking for a more modern language, I would
        suggest <RustLink /> or <GoLink />. Both of these languages are gaining
        popularity in industry and have good support for building web services.
      </p>
      <p>
        Having said that, <JavaLink /> is quite bloated and I have done some
        recent work to rebuild the SDQ app listed below in Rust. This has
        yielded a much smaller application binary, and consumes significantly
        less RAM.
      </p>
      <p>
        With that in mind, if you wish to explore <RustLink /> or <GoLink /> for
        the same project, that would be a good choice. I would actually suggest{" "}
        <GoLink /> for newer programmers, Rust is rather exacting and I wouldn't
        recommend it for beginners.
      </p>
      <h2>Database</h2>
      <p>
        <SQLLink /> is the language of relational databases and I would suggest
        learning this as a distinct skill.
      </p>
      <p>
        Many of the server side frameworks like <SpringBootLink /> provide
        built-in support for interacting with relational databases. But I would
        give a note of caution on using anything that 'hides' the SQL. Spring
        has something called JPA (Java Persistence API) which allows you to
        define your database schema in Java code and then generates the SQL for
        you. This is a very powerful tool, but it can also be a bit of a black
        box. I would suggest learning SQL and how to interact with a database
        directly, rather than relying on an ORM (Object Relational Mapper) like
        JPA.
      </p>
      <h2>Deployment</h2>
      <p>
        Once you have written your code, you need to deploy it somewhere so you
        can play with it. There is a difference between running it locally in
        dev mode, and deploying it to a server (even if that server is still
        your own machine).
      </p>
      <p>
        <DockerLink /> is the ubiquitous standard for creating deployable
        applications in the form of <strong>containers</strong>.
      </p>
      <p>
        There are a couple of ways you can go about this, when it comes to a 3
        tier application as described above. I would go with option 1 to start
        with.
      </p>
      <ul>
        <li>
          Build the web app as static resources, and copy it into the service
          layer to host directly from within it. The SDQ app linked below does
          this.
        </li>
        <li>
          Build the web app resources and host them inside a separate web server
          (like <NginxLink />) and setup communication between the front end
          container and the backend. The sports day app below does this.
        </li>
      </ul>
      <h2>Automation</h2>
      <p>
        This is perhaps more optional, but I tend to create scripts to automate
        development tasks, and effectively document them in a runnable fashion.
      </p>
      <p>
        It's easy to get carried away with this, but you will find the following
        in my personal repos
      </p>
      <ul>
        <li>
          <MakeLink /> - used by Sports Day
        </li>
        <li>
          <JustLink /> - used by Strengths and Difficulties Questionnaire
        </li>
      </ul>
      <p>
        I've found this a very effective way of capturing the dependencies
        between the various build and deployment tasks. The dream is that a new
        developer just clones the repo and runs <pre>make run</pre> or{" "}
        <pre>just run</pre> and the application is up and running. Inevitably
        there are tooling issues, and different operating systems have their
        quirks, but that is the idea.
      </p>
      <h2 id="personal-projects">Example Personal Projects</h2>
      <ul>
        <li>
          <SDQProjectLink />
          <p>
            This is under active development, so it does work up to a point.
          </p>
        </li>
        <li>
          <SportsDayProjectLink />
          <p>
            This is not particularly well developed, but it does establish the
            stack described above. It also contains examples of system testing.
          </p>
        </li>
      </ul>
    </div>
  );
}

export default PersonalProject;
