import React from "react";
import { Link, useMatches } from "react-router";
import type { NavHandle } from "../routes";

const NO_OP = () => {};

type Props = {
  navRef: React.RefObject<HTMLElement | null>;
  onClose?: () => void;
};

type SectionNavProps = Pick<Props, "onClose"> & {
  activeSections?: SectionName[];
};

const EMPTY_SECTIONS: SectionName[] = [];

export type SectionName =
  | "Networks"
  | "Industry"
  | "Programming"
  | "Databases"
  | "A-Level";

function getSubnavClassName(
  section: SectionName,
  activeSections: SectionName[],
) {
  return `subnav ${!activeSections.includes(section) ? "collapsed" : ""}`;
}

export function NetworkNavLinks({
  onClose = NO_OP,
  activeSections = EMPTY_SECTIONS,
}: SectionNavProps) {
  return (
    <ul className={getSubnavClassName("Networks", activeSections)}>
      <li>
        <Link to="/networks/story" onClick={onClose}>
          A Network Story
        </Link>
      </li>
      <li>
        <Link to="/networks/simple-lan" onClick={onClose}>
          Building Simple LAN
        </Link>
      </li>
      <li>
        <Link to="/networks/setting-up-web-server" onClick={onClose}>
          Setting Up Web Server
        </Link>
      </li>
      <li>
        <Link to="/networks/setting-up-dhcp" onClick={onClose}>
          Setting Up DHCP
        </Link>
      </li>
      <li>
        <Link to="/networks/routing-two-lans" onClick={onClose}>
          Routing Two LANs
        </Link>
      </li>
      <li>
        <Link to="/networks/setting-up-email" onClick={onClose}>
          Setting Up Email
        </Link>
      </li>
    </ul>
  );
}

function IndustryNavLinks({
  onClose = NO_OP,
  activeSections = EMPTY_SECTIONS,
}: SectionNavProps) {
  return (
    <ul className={getSubnavClassName("Industry", activeSections)}>
      <li>
        <Link to="/industry/sdlc" onClick={onClose}>
          Software Development Life Cycle
        </Link>
      </li>
      <li>
        <Link to="/industry/profiles" onClick={onClose}>
          Industry Profiles
        </Link>
      </li>
      <li>
        <Link to="/industry/work-experience" onClick={onClose}>
          Work Experience
        </Link>
      </li>
      <li>
        <Link to="/industry/personal-project" onClick={onClose}>
          Personal Project
        </Link>
      </li>
    </ul>
  );
}

function ProgrammingNavLinks({
  onClose = NO_OP,
  activeSections = EMPTY_SECTIONS,
}: SectionNavProps) {
  return (
    <ul className={getSubnavClassName("Programming", activeSections)}>
      <li>
        <Link to="/programming/oop" onClick={onClose}>
          Object Oriented Programming
        </Link>
      </li>
      <li>
        <Link to="/programming/physics-simulation" onClick={onClose}>
          Physics Simulation Activity
        </Link>
      </li>
    </ul>
  );
}

function DatabaseNavLinks({
  onClose = NO_OP,
  activeSections = EMPTY_SECTIONS,
}: SectionNavProps) {
  return (
    <ul className={getSubnavClassName("Databases", activeSections)}>
      <li>
        <Link to="/databases/entity-relationship-diagrams" onClick={onClose}>
          Entity Relationship Diagrams
        </Link>
      </li>
      <li>
        <Link to="/databases/sql" onClick={onClose}>
          SQL
        </Link>
      </li>
      <li>
        <Link to="/databases/sqlite" onClick={onClose}>
          SQLite
        </Link>
      </li>
      <li>
        <Link to="/databases/normalisation" onClick={onClose}>
          Normalisation
        </Link>
      </li>
      <li>
        <Link to="/databases/terminology" onClick={onClose}>
          Terminology
        </Link>
      </li>
      <li>
        <Link to="/databases/playground" onClick={onClose}>
          SQL Playground
        </Link>
      </li>
      <li>
        <Link to="/databases/exercises" onClick={onClose}>
          SQL Exercises
        </Link>
      </li>
    </ul>
  );
}

function ALeveNavLinks({
  onClose = NO_OP,
  activeSections = EMPTY_SECTIONS,
}: SectionNavProps) {
  return (
    <ul className={getSubnavClassName("A-Level", activeSections)}>
      <li>
        <Link to="/a-level/ocr-spec" onClick={onClose}>
          Curriculum Support
        </Link>
      </li>
      <li>
        <Link to="/a-level/project" onClick={onClose}>
          A Level Project
        </Link>
      </li>
    </ul>
  );
}

function NavBar({ navRef, onClose = NO_OP }: Props) {
  const matches = (useMatches() as Array<{ handle?: NavHandle }>) || [];
  const activeSections: SectionName[] =
    matches
      .map((m) => m.handle?.navSection)
      .filter(Boolean)
      .map((d) => d as SectionName) || EMPTY_SECTIONS;
  return (
    <nav className="sidebar" ref={navRef}>
      <h2>IIG Fusion</h2>
      <ul>
        <li>
          <Link to="/" onClick={onClose}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/a-level" onClick={onClose}>
            A-Level
          </Link>
          <ALeveNavLinks activeSections={activeSections} onClose={onClose} />
        </li>
        <li>
          <Link to="/industry" onClick={onClose}>
            Industry
          </Link>
          <IndustryNavLinks activeSections={activeSections} onClose={onClose} />
        </li>

        <li>
          <Link to="/networks" onClick={onClose}>
            Networks
          </Link>
          <NetworkNavLinks activeSections={activeSections} onClose={onClose} />
        </li>
        <li>
          <Link to="/databases" onClick={onClose}>
            Databases
          </Link>
          <DatabaseNavLinks activeSections={activeSections} onClose={onClose} />
        </li>
        <li>
          <Link to="/programming" onClick={onClose}>
            Programming
          </Link>
          <ProgrammingNavLinks
            activeSections={activeSections}
            onClose={onClose}
          />
        </li>
      </ul>
    </nav>
  );
}
export default NavBar;
