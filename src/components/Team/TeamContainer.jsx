import React from 'react';
import TeamHeader from './TeamHeader';
import TeamCard from './TeamCard';

import teamTaylor from '../../assets/team_taylor.png';
import teamLeo from '../../assets/team_leo.png';
import teamMinh from '../../assets/team_minh.png';
import teamAisha from '../../assets/team_aisha.png';

export const TeamContainer = () => {
  const teamList = [
    {
      name: 'Taylor Jones',
      role: 'Founder of AHS Connects',
      image: teamTaylor
    },
    {
      name: 'Leo Martin',
      role: 'CEO of AHS Connects',
      image: teamLeo
    },
    {
      name: 'Minh Nguyen',
      role: 'Design Lead',
      image: teamMinh
    },
    {
      name: 'Aisha Rahman',
      role: 'Marketing Manager',
      image: teamAisha
    }
  ];

  return (
    <section id="team" className="py-24 bg-white relative z-10 border-t border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TeamHeader />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamList.map((member, idx) => (
            <TeamCard key={idx} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamContainer;
