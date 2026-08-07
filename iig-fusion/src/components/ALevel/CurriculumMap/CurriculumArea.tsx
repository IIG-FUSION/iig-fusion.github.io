type Props = {
  area: string;
};
function CurriculumArea({ area }: Props) {
  return <div className="curriculum">{area}</div>;
}
export default CurriculumArea;
