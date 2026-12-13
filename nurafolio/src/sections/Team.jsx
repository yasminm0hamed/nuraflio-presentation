import SectionHeading from '../components/SectionHeading';
import TeamCard from '../components/TeamCard';
import { TEAM_MEMBERS } from '../data/team';
import { useTeamModal } from '../context/TeamModalContext';

export default function Team() {
  const { openMember } = useTeamModal();
  return (
    <section id="team" className="section section--alt" aria-labelledby="team-title">
      <div className="container">
        <SectionHeading index="02" eyebrow="MEET THE TEAM" id="team-title" title="طيب مين الناس اللي عملت كل ده؟ 👀">
          كل واحد فينا كان عنده حتة مختلفة في الصورة الكبيرة.
        </SectionHeading>
        <div className="team-grid">
          {TEAM_MEMBERS.map((m, i) => (
            <TeamCard key={m.id} member={m} index={i} onOpen={openMember} />
          ))}
        </div>
      </div>
    </section>
  );
}
