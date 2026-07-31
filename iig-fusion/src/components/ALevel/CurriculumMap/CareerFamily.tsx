type Props = {
  name: string;
  careers: string[];
};

function CareerFamily({ name, careers }: Props) {
  return (
    <div className="career-family">
      <h3>{name}</h3>
      <ul>
        {careers.map((career) => (
          <li key={career}>{career}</li>
        ))}
      </ul>
    </div>
  );
}

export default CareerFamily;
