import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import TeamModal from '../components/TeamModal';
import { TEAM_MEMBERS } from '../data/team';

const TeamModalContext = createContext({ openMember: () => {} });
export const useTeamModal = () => useContext(TeamModalContext);

export function TeamModalProvider({ children }) {
  const [activeId, setActiveId] = useState(null);
  const [dir, setDir] = useState(1);
  const openMember = useCallback((id) => { setDir(1); setActiveId(id); }, []);
  const close = useCallback(() => setActiveId(null), []);
  const step = useCallback((delta) => {
    setDir(delta);
    setActiveId((cur) => {
      const i = TEAM_MEMBERS.findIndex((m) => m.id === cur);
      return TEAM_MEMBERS[(i + delta + TEAM_MEMBERS.length) % TEAM_MEMBERS.length].id;
    });
  }, []);
  const value = useMemo(() => ({ openMember }), [openMember]);
  const member = TEAM_MEMBERS.find((m) => m.id === activeId);

  return (
    <TeamModalContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {member && <TeamModal key="team-modal" member={member} dir={dir} onClose={close} onStep={step} />}
      </AnimatePresence>
    </TeamModalContext.Provider>
  );
}
