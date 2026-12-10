import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  CreditCard,
  Download,
  Droplets,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  RotateCw,
  Search,
  Users,
  X,
} from 'lucide-react';
import {
  TEAM_DEPARTMENTS,
  TEAM_EMPLOYEES,
  type TeamDepartment,
  type TeamEmployee,
} from '../data/teamData';
import {
  APPLE_EASE,
  GlowGlassCard,
  Reveal,
  SPRING_SNAPPY,
} from './MotionPrimitives';

function getInitials(name: string): string {
  const cleaned = name.replace(/^(engr\.|md\.|ar\.|dr\.)\s*/gi, '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'EC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function downloadEmployeeVCard(emp: TeamEmployee) {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${emp.name}`,
    'ORG:Edifice Consultants',
    `TITLE:${emp.role}`,
    emp.phoneRaw ? `TEL;TYPE=CELL,VOICE:${emp.phoneRaw}` : '',
    emp.email ? `EMAIL;TYPE=INTERNET:${emp.email}` : '',
    `ADR;TYPE=WORK:;;${emp.location};Dhaka;;1000;Bangladesh`,
    emp.qualification ? `NOTE:${emp.qualification}` : '',
    'END:VCARD',
  ].filter(Boolean);

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/vcard;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${emp.name.replace(/[^a-z0-9]+/gi, '_')}_Edifice.vcf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const EmployeeDirectorySection: React.FC = () => {
  const [selectedDepartment, setSelectedDepartment] =
    useState<TeamDepartment>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cardModalEmployee, setCardModalEmployee] =
    useState<TeamEmployee | null>(null);
  const [cardSide, setCardSide] = useState<'front' | 'back'>('front');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && cardModalEmployee) {
        setCardModalEmployee(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cardModalEmployee]);

  const filteredEmployees = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TEAM_EMPLOYEES.filter((emp) => {
      const matchesDept =
        selectedDepartment === 'All' || emp.department === selectedDepartment;
      if (!matchesDept) return false;
      if (!q) return true;
      return [
        emp.name,
        emp.role,
        emp.department,
        emp.employeeCode,
        emp.qualification,
        emp.email,
        emp.phone,
        emp.bloodGroup,
      ]
        .filter(Boolean)
        .some((val) => val!.toLowerCase().includes(q));
    });
  }, [selectedDepartment, searchQuery]);

  const openCardModal = (emp: TeamEmployee) => {
    setCardSide('front');
    setCardModalEmployee(emp);
  };

  return (
    <section
      id="employees"
      className="pt-8 pb-20 lg:pt-10 lg:pb-24 text-white"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <Reveal className="apple-glass-strong arch-frame rounded-3xl p-6 sm:p-10 lg:p-12">
          {/* Editorial Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-wide text-[#FF6B47] font-semibold mb-2.5">
                Studio People &amp; Employee Directory
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-white text-balance">
                Architects, engineers &amp; studio specialists
              </h2>
              <p className="mt-3 text-base text-zinc-300 leading-relaxed max-w-2xl">
                Meet the complete team at Edifice Consultants — architects,
                civil and electrical engineers, management, and operations based
                at Floor-19, Planners Tower, Bangla Motor, Dhaka.
              </p>
            </div>

            <div className="lg:col-span-5 lg:text-right space-y-1">
              <p className="font-mono text-2xl font-bold text-white tracking-tight">
                {TEAM_EMPLOYEES.length} Team Members
              </p>
              <p className="text-xs font-mono text-zinc-400">
                Office PH: 9677818 · Studio MO: +880 1682-947555
              </p>
            </div>
          </div>

          {/* Interactive Department Tabs with Gliding Active Pill & Search Input */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
            <div
              role="tablist"
              aria-label="Filter employees by department"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/[0.06] border border-white/10 rounded-2xl self-start"
            >
              {TEAM_DEPARTMENTS.map((dept) => {
                const active = selectedDepartment === dept;
                const count =
                  dept === 'All'
                    ? TEAM_EMPLOYEES.length
                    : TEAM_EMPLOYEES.filter((e) => e.department === dept).length;
                return (
                  <button
                    key={dept}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedDepartment(dept)}
                    className={`relative px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-zinc-950'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="team-dept-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 bg-white rounded-xl shadow-xs"
                      />
                    )}
                    <span className="relative z-10">
                      {dept}{' '}
                      <span
                        className={`font-mono text-[11px] ml-0.5 ${
                          active ? 'text-[#D94A27]' : 'text-zinc-500'
                        }`}
                      >
                        ({count})
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, role, ID, degree..."
                aria-label="Search employee directory"
                className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-500 bg-white/[0.07] border border-white/15 rounded-full focus:outline-none focus:border-[#FF6B47] focus:ring-2 focus:ring-[#FF6B47]/25 transition-all"
              />
            </div>
          </div>

          {/* Employee Directory Cards with Animated Layout Filtering */}
          {filteredEmployees.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredEmployees.map((emp, idx) => (
                  <motion.div
                    layout
                    key={emp.id}
                    initial={{ opacity: 0, y: 20, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx * 0.045, 0.28),
                      ease: APPLE_EASE,
                    }}
                  >
                    <GlowGlassCard className="h-full apple-glass-card rounded-2xl p-6 flex flex-col justify-between hover:border-white/25 transition-colors duration-200">
                      <div>
                        {/* Portrait / Monogram + Primary Identity */}
                        <div className="flex items-start gap-4">
                          {emp.photoSrc ? (
                            <div className="w-16 h-20 rounded-2xl overflow-hidden border border-white/15 bg-zinc-900 shrink-0 shadow-md">
                              <img
                                src={emp.photoSrc}
                                alt={emp.name}
                                referrerPolicy="no-referrer"
                                loading="lazy"
                                className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                              />
                            </div>
                          ) : (
                            <div className="w-16 h-20 rounded-2xl bg-gradient-to-br from-[#D94A27] via-[#9E3116] to-[#3B170F] border border-white/15 text-white font-display font-bold text-lg flex items-center justify-center shrink-0 shadow-md">
                              {getInitials(emp.name)}
                            </div>
                          )}

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-zinc-400">
                              <span className="text-[#FF6B47] font-semibold">
                                {emp.department}
                              </span>
                              {emp.employeeCode && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-zinc-200 font-medium">
                                    ID {emp.employeeCode}
                                  </span>
                                </>
                              )}
                            </div>

                            <h3 className="mt-1 font-display text-lg font-bold text-white tracking-tight leading-snug">
                              {emp.name}
                            </h3>

                            <p className="mt-0.5 text-xs font-medium text-zinc-200 leading-snug">
                              {emp.role}
                            </p>
                          </div>
                        </div>

                        {/* Academic / Professional Qualification */}
                        {emp.qualification && (
                          <div className="mt-4 flex items-start gap-2 text-xs text-zinc-300">
                            <GraduationCap
                              size={14}
                              className="text-[#FF6B47] shrink-0 mt-0.5"
                            />
                            <span>{emp.qualification}</span>
                          </div>
                        )}

                        {/* Concise Role Scope */}
                        {emp.bio && (
                          <p className="mt-3 text-xs text-zinc-400 leading-relaxed">
                            {emp.bio}
                          </p>
                        )}
                      </div>

                      {/* Direct Contact & Verified ID Metadata */}
                      <div className="mt-5 pt-4 border-t border-white/10 space-y-2.5 text-xs">
                        {emp.phone && (
                          <a
                            href={`tel:${emp.phoneRaw ?? emp.phone.replace(/\s+/g, '')}`}
                            className="flex items-center gap-2 font-mono text-zinc-100 hover:text-[#FF6B47] transition-colors"
                          >
                            <Phone size={13} className="text-[#FF6B47] shrink-0" />
                            <span>{emp.phone}</span>
                          </a>
                        )}

                        {emp.email && (
                          <a
                            href={`mailto:${emp.email}`}
                            className="flex items-center gap-2 text-zinc-200 hover:text-[#FF6B47] transition-colors truncate"
                          >
                            <Mail size={13} className="text-[#FF6B47] shrink-0" />
                            <span className="truncate">{emp.email}</span>
                          </a>
                        )}

                        {(emp.bloodGroup || emp.issuedDate) && (
                          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11px] font-mono text-zinc-400 pt-0.5">
                            {emp.bloodGroup && (
                              <span className="inline-flex items-center gap-1 text-zinc-300">
                                <Droplets size={11} className="text-[#FF6B47]" />
                                Blood: {emp.bloodGroup}
                              </span>
                            )}
                            {emp.issuedDate && (
                              <span className="inline-flex items-center gap-1 text-zinc-400">
                                <Calendar size={11} className="text-zinc-500" />
                                ID Issued: {emp.issuedDate}
                              </span>
                            )}
                          </div>
                        )}

                        {/* Card & Contact Actions */}
                        <div className="pt-3 mt-1 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                          {emp.visitingCardFront ? (
                            <motion.button
                              type="button"
                              whileHover={{ x: 2 }}
                              onClick={() => openCardModal(emp)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FF6B47] transition-colors cursor-pointer"
                            >
                              <CreditCard size={13} className="text-[#FF6B47]" />
                              View Visiting Card
                            </motion.button>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500">
                              <MapPin size={12} />
                              Planners Tower HQ
                            </span>
                          )}

                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => downloadEmployeeVCard(emp)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold text-zinc-200 hover:text-white bg-white/[0.06] hover:bg-white/15 border border-white/12 rounded-full transition-colors cursor-pointer"
                          >
                            <Download size={11} />
                            Save Contact
                          </motion.button>
                        </div>
                      </div>
                    </GlowGlassCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-12 text-center apple-glass-card rounded-2xl"
            >
              <Users size={28} className="mx-auto text-zinc-500 mb-3" />
              <p className="font-display text-base font-semibold text-white">
                No matching team members found
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Try clearing your search or selecting another department.
              </p>
            </motion.div>
          )}
        </Reveal>
      </div>

      {/* Official Visiting Card Lightbox Modal with Real 3D Flip Animation */}
      <AnimatePresence>
        {cardModalEmployee && cardModalEmployee.visitingCardFront && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="employee-card-modal-title"
            onClick={() => setCardModalEmployee(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={SPRING_SNAPPY}
              className="relative w-full max-w-md bg-[#10131C]/95 backdrop-blur-2xl border border-white/15 rounded-3xl p-6 shadow-2xl text-white space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-mono text-[#FF6B47] font-semibold">
                    Official Office Visiting Card
                  </p>
                  <h3
                    id="employee-card-modal-title"
                    className="font-display text-xl font-bold text-white mt-0.5"
                  >
                    {cardModalEmployee.name}
                  </h3>
                  <p className="text-xs text-zinc-400">
                    {cardModalEmployee.role}
                  </p>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ rotate: 90, scale: 1.05 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setCardModalEmployee(null)}
                  aria-label="Close visiting card preview"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-full text-zinc-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  <X size={18} />
                </motion.button>
              </div>

              {/* Real 3D Flip Visiting Card */}
              <div className="flex justify-center card-perspective">
                <motion.div
                  onClick={() =>
                    cardModalEmployee.visitingCardBack &&
                    setCardSide((prev) => (prev === 'front' ? 'back' : 'front'))
                  }
                  animate={{ rotateY: cardSide === 'front' ? 0 : 180 }}
                  transition={{ duration: 0.65, ease: APPLE_EASE }}
                  className="relative w-full max-w-[300px] aspect-[4/7] card-preserve-3d cursor-pointer"
                >
                  {/* Front Side */}
                  <div className="absolute inset-0 card-backface-hidden rounded-2xl overflow-hidden border border-white/20 bg-[#D8D8D8] shadow-2xl">
                    <img
                      src={cardModalEmployee.visitingCardFront}
                      alt={`${cardModalEmployee.name} — Official Visiting Card (Front)`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Back Side */}
                  {cardModalEmployee.visitingCardBack && (
                    <div
                      style={{ transform: 'rotateY(180deg)' }}
                      className="absolute inset-0 card-backface-hidden rounded-2xl overflow-hidden border border-white/20 bg-[#D8D8D8] shadow-2xl"
                    >
                      <img
                        src={cardModalEmployee.visitingCardBack}
                        alt={`${cardModalEmployee.name} — Official Visiting Card (Back)`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                </motion.div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                {cardModalEmployee.visitingCardBack ? (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() =>
                      setCardSide((prev) =>
                        prev === 'front' ? 'back' : 'front'
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-full transition-colors cursor-pointer"
                  >
                    <RotateCw size={13} />
                    {cardSide === 'front' ? 'Flip to Back' : 'Flip to Front'}
                  </motion.button>
                ) : (
                  <span />
                )}

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => downloadEmployeeVCard(cardModalEmployee)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#D94A27] hover:bg-[#B83819] rounded-full transition-colors cursor-pointer"
                >
                  <Download size={13} />
                  Save Contact (.vcf)
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
