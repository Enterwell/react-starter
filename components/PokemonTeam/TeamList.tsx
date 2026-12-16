export type TeamProps = {
  members?: string[];
};

export default function TeamList({ members = [] }: TeamProps) {
  if (!members.length) return <p>Your team is empty.</p>;

  return (
    <ul aria-label="Team members">
      {members.map(name => <li key={name}>{name}</li>)}
    </ul>
  );
}
