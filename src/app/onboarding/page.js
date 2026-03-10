'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const skillOptions = ['React', 'Vue', 'Next.js', 'Python', 'Node.js', 'Flutter', 'Swift', 'ML/AI', 'Data Science', 'Design', 'Product', 'Marketing', 'DevOps', 'Blockchain', 'Game Dev'];
const interestOptions = [
  { label: 'EdTech', emoji: '📚' },
  { label: 'HealthTech', emoji: '🏥' },
  { label: 'AI/ML', emoji: '🤖' },
  { label: 'Social Good', emoji: '🌍' },
  { label: 'Sustainability', emoji: '🌱' },
  { label: 'FinTech', emoji: '💸' },
  { label: 'Gaming', emoji: '🎮' },
  { label: 'Research', emoji: '🔬' },
  { label: 'Productivity', emoji: '⚡' },
  { label: 'Developer Tools', emoji: '🛠' },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [name, setName] = useState('');
  const [college, setCollege] = useState('');
  const [year, setYear] = useState('');
  const [degree, setDegree] = useState('');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [selectedInterests, setSelectedInterests] = useState([]);

  useEffect(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('pb_onboarded')) {
      router.replace('/');
    }
  }, [router]);

  const nextStep = () => { setDirection(1); setStep(step + 1); };
  const prevStep = () => { setDirection(-1); setStep(step - 1); };

  const toggleSkill = (s) => {
    setSelectedSkills(selectedSkills.includes(s) ? selectedSkills.filter((sk) => sk !== s) : [...selectedSkills, s]);
  };
  const toggleInterest = (i) => {
    setSelectedInterests(selectedInterests.includes(i) ? selectedInterests.filter((x) => x !== i) : [...selectedInterests, i]);
  };

  const finish = () => {
    localStorage.setItem('pb_onboarded', 'true');
    router.push('/');
  };

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <div className="onboarding-page">
      <div className="onboarding-bg" />

      {/* Step dots */}
      <div className="step-dots">
        {[1, 2, 3].map((s) => (
          <div key={s} className={`step-dot ${step >= s ? 'active' : ''}`} />
        ))}
      </div>

      <div className="onboarding-container">
        <AnimatePresence mode="wait" custom={direction}>
          {step === 1 && (
            <motion.div
              key="step1"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="onboarding-step"
            >
              <h1 className="onboarding-title">Who are you? 👋</h1>
              <p className="onboarding-subtitle">Tell us a bit about yourself.</p>
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="form-group">
                <label>College</label>
                <input type="text" placeholder="Your college" value={college} onChange={(e) => setCollege(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Year</label>
                <div className="year-btns">
                  {['1st', '2nd', '3rd', '4th', 'Masters'].map((y) => (
                    <button key={y} className={`year-btn ${year === y ? 'active' : ''}`} onClick={() => setYear(y)}>{y}</button>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label>Degree</label>
                <input type="text" placeholder="e.g., B.Tech CS" value={degree} onChange={(e) => setDegree(e.target.value)} />
              </div>
              <button className="btn-primary onboarding-next" onClick={nextStep}>Continue →</button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="onboarding-step"
            >
              <h1 className="onboarding-title">What can you build? 🛠</h1>
              <p className="onboarding-subtitle">Select your skills.</p>
              <div className="skill-grid">
                {skillOptions.map((s) => (
                  <button
                    key={s}
                    className={`skill-tag ${selectedSkills.includes(s) ? 'selected' : ''}`}
                    onClick={() => toggleSkill(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="onboarding-nav">
                <button className="btn-secondary" onClick={prevStep}>← Back</button>
                <button className="btn-primary" onClick={nextStep}>Continue →</button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="onboarding-step"
            >
              <h1 className="onboarding-title">What do you want to build? 🚀</h1>
              <p className="onboarding-subtitle">Pick your interests.</p>
              <div className="interest-grid">
                {interestOptions.map((i) => (
                  <button
                    key={i.label}
                    className={`interest-tag ${selectedInterests.includes(i.label) ? 'selected' : ''}`}
                    onClick={() => toggleInterest(i.label)}
                  >
                    <span className="interest-emoji">{i.emoji}</span>
                    <span>{i.label}</span>
                  </button>
                ))}
              </div>
              <div className="onboarding-nav">
                <button className="btn-secondary" onClick={prevStep}>← Back</button>
                <button className="btn-primary finish-btn" onClick={finish}>Go to Feed →</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx>{`
        .onboarding-page { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; overflow: hidden; margin-left: calc(-1 * var(--sidebar-width)); width: calc(100% + var(--sidebar-width)); }
        .onboarding-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 30% 50%, rgba(94,106,210,0.12), transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(0,201,167,0.08), transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(139,92,246,0.08), transparent 50%); animation: bg-shift 10s ease-in-out infinite alternate; z-index: 0; }
        @keyframes bg-shift { 0% { transform: scale(1); } 100% { transform: scale(1.1); } }
        .step-dots { display: flex; gap: 8px; position: relative; z-index: 2; margin-bottom: 32px; }
        .step-dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,0.1); transition: all 0.3s ease; }
        .step-dot.active { background: var(--accent); box-shadow: 0 0 12px var(--accent-glow); }
        .onboarding-container { position: relative; z-index: 2; width: 100%; max-width: 520px; padding: 0 24px; }
        .onboarding-step { }
        .onboarding-title { font-family: var(--font-heading); font-size: 32px; font-weight: 800; color: var(--text-primary); margin-bottom: 8px; text-align: center; }
        .onboarding-subtitle { font-size: 15px; color: var(--text-secondary); margin-bottom: 32px; text-align: center; }
        .form-group { margin-bottom: 20px; }
        .form-group label { display: block; font-size: 12px; font-weight: 600; color: var(--text-secondary); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.05em; }
        .year-btns { display: flex; gap: 8px; flex-wrap: wrap; }
        .year-btn { padding: 8px 18px; border-radius: 10px; border: 1px solid var(--border-subtle); background: transparent; color: var(--text-secondary); font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.2s ease; font-family: var(--font-body); }
        .year-btn.active { background: var(--accent); color: white; border-color: var(--accent); }
        .year-btn:hover:not(.active) { border-color: rgba(255,255,255,0.1); color: var(--text-primary); }
        .onboarding-next { width: 100%; padding: 12px; font-size: 15px; margin-top: 8px; }
        .onboarding-nav { display: flex; gap: 12px; margin-top: 24px; }
        .onboarding-nav .btn-primary, .onboarding-nav .btn-secondary { flex: 1; padding: 12px; font-size: 15px; text-align: center; }

        .skill-grid, .interest-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 8px; }
        .skill-tag, .interest-tag { padding: 12px; border-radius: 12px; border: 1px solid var(--border-subtle); background: rgba(255,255,255,0.02); color: var(--text-secondary); font-size: 13px; font-weight: 500; cursor: pointer; transition: all 0.2s ease; text-align: center; font-family: var(--font-body); }
        .skill-tag.selected, .interest-tag.selected { background: rgba(94,106,210,0.12); border-color: var(--accent); color: var(--accent); }
        .skill-tag:hover:not(.selected), .interest-tag:hover:not(.selected) { border-color: rgba(255,255,255,0.1); color: var(--text-primary); }
        .interest-tag { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 16px 12px; }
        .interest-emoji { font-size: 24px; }
        .finish-btn { background: linear-gradient(135deg, var(--accent), var(--teal)) !important; }

        @media (max-width: 640px) {
          .skill-grid, .interest-grid { grid-template-columns: repeat(2, 1fr); }
          .onboarding-title { font-size: 24px; }
        }
      `}</style>
    </div>
  );
}
