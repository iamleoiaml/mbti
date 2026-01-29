
import React, { useState, useEffect, useCallback } from 'react';
import { AppState, MBTIType, MBTIResult } from './types';
import { QUESTIONS, MBTI_DATA } from './constants';
import { generatePersonalityDescription } from './services/gemini';

// Components
const ThemeToggle = ({ isDark, onToggle }: { isDark: boolean, onToggle: () => void }) => (
  <button 
    onClick={onToggle}
    className="fixed top-6 right-6 p-3 rounded-full hand-drawn-border bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 z-50 transition-all hover:scale-110"
  >
    {isDark ? (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ) : (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
      </svg>
    )}
  </button>
);

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(false);
  const [appState, setAppState] = useState<AppState>(AppState.START);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<MBTIType[]>([]);
  const [result, setResult] = useState<MBTIResult | null>(null);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleStart = () => setAppState(AppState.QUIZ);

  const handleAnswer = (value: MBTIType) => {
    const nextAnswers = [...answers, value];
    setAnswers(nextAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateResult(nextAnswers);
    }
  };

  const calculateResult = async (finalAnswers: MBTIType[]) => {
    setAppState(AppState.LOADING);
    
    // Simple logic to determine MBTI from 4 questions
    // In this app: Q1 (E/I), Q2 (S/N), Q3 (T/F), Q4 (J/P)
    const mbti = finalAnswers.join('');
    const data = MBTI_DATA[mbti] || MBTI_DATA['ENFP']; // Fallback
    
    const description = await generatePersonalityDescription(mbti, data.character);
    
    setResult({
      title: data.title,
      characterName: data.character,
      description,
      imageUrl: `https://api.dicebear.com/7.x/adventurer/svg?seed=${data.seed}&backgroundColor=FDFCE6`,
      match: mbti
    });
    setAppState(AppState.RESULT);
  };

  const reset = () => {
    setAppState(AppState.START);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <div className="min-h-screen max-w-lg mx-auto p-6 flex flex-col items-center justify-center relative transition-colors duration-300">
      <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />

      {appState === AppState.START && (
        <div className="text-center w-full space-y-8 animate-in fade-in zoom-in duration-500">
          <div className="relative inline-block float-animation">
            <div className="w-48 h-48 rounded-full bg-white dark:bg-zinc-800 flex items-center justify-center hand-drawn-border overflow-hidden p-4">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeQB_V-qQp-r-DBgdVYDt3sGJhdJ_8rC_6EeQ1MLvlmiz8US-b6tzmnAYcfdpOFDv0IoAvd0L-MCP62JEnVzIXnUCmylb2x4bNgcaDK723PMJP3cw4qRm7DwQXlkVe5NXbt7agc8j59RJsYEZ8NS941BgZDoSUBKwK8h7gu3jAQ_hnVbkfbTpeYLS-01KntdTtord72Z0QpE00QWrB6K5KenEyw4cOnz_Vu1Iu3ACOeusigwGDe9tRntMp3DUcqO-Szcholuz4N6vM" 
                alt="Main Mascot" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="absolute -bottom-2 -right-4 bg-pink-400 text-white px-4 py-1 rounded-full hand-drawn-border text-2xl font-bold">
              안녕!
            </div>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-6xl font-black text-zinc-900 dark:text-zinc-100 leading-tight">
              나의 꼬마 캐릭터<br />MBTI 테스트
            </h1>
            <p className="text-2xl text-zinc-600 dark:text-zinc-400 font-medium">
              4가지 질문으로 알아보는<br />나의 진짜 성격 유형!
            </p>
          </div>

          <button 
            onClick={handleStart}
            className="w-full py-6 text-4xl font-black bg-[#FBBC05] text-zinc-900 rounded-2xl hand-drawn-border btn-press transition-all hover:scale-[1.02]"
          >
            시작하기
          </button>
        </div>
      )}

      {appState === AppState.QUIZ && (
        <div className="w-full space-y-10 animate-in slide-in-from-right duration-500">
          <div className="flex flex-col items-center gap-2">
            <div className="bg-white dark:bg-zinc-800 px-6 py-1 rounded-full hand-drawn-border text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {currentQuestionIndex + 1} / {QUESTIONS.length}
            </div>
          </div>

          <div className="text-center min-h-[140px] flex items-center justify-center">
            <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 leading-relaxed px-2">
              {QUESTIONS[currentQuestionIndex].text}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {QUESTIONS[currentQuestionIndex].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option.value)}
                className="group w-full p-8 text-2xl bg-white dark:bg-zinc-800 rounded-3xl hand-drawn-border btn-press transition-all hover:bg-zinc-50 dark:hover:bg-zinc-700 flex flex-col items-center gap-4"
              >
                <span className="text-5xl group-hover:scale-125 transition-transform duration-300">
                  {option.icon}
                </span>
                <span className="font-bold text-zinc-800 dark:text-zinc-200">
                  {option.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {appState === AppState.LOADING && (
        <div className="text-center space-y-8">
          <div className="w-32 h-32 mx-auto float-animation">
            <div className="w-full h-full rounded-full border-8 border-t-pink-500 border-zinc-200 animate-spin"></div>
          </div>
          <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 animate-pulse">
            꼬마 캐릭터가<br />당신을 분석하고 있어요...
          </p>
        </div>
      )}

      {appState === AppState.RESULT && result && (
        <div className="w-full space-y-6 animate-in zoom-in fade-in duration-700">
          <div className="text-center">
             <h3 className="text-2xl font-bold text-zinc-500 dark:text-zinc-400 mb-2">당신은...</h3>
             <div className="bg-white dark:bg-zinc-800 p-8 rounded-[40px] hand-drawn-border relative">
                <div className="w-48 h-48 mx-auto mb-6 bg-[#FEF9C3] dark:bg-zinc-700 rounded-full hand-drawn-border overflow-hidden p-2">
                  <img src={result.imageUrl} alt={result.characterName} className="w-full h-full object-contain" />
                </div>
                <h2 className="text-5xl font-black text-zinc-900 dark:text-zinc-100 mb-2">
                  {result.characterName}
                </h2>
                <span className="inline-block bg-pink-100 text-pink-600 px-4 py-1 rounded-full font-bold text-xl mb-6">
                   {result.title} ({result.match})
                </span>
                <p className="text-2xl text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
                  {result.description}
                </p>
             </div>
          </div>

          <div className="grid grid-cols-1 gap-4 pt-4">
            <button 
              onClick={reset}
              className="w-full py-5 text-3xl font-bold bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-2xl hand-drawn-border btn-press transition-all"
            >
              다시 하기
            </button>
            <button 
              onClick={() => {
                const text = `나의 꼬마 캐릭터는 [${result.characterName}]! 당신의 캐릭터도 확인해보세요!`;
                if (navigator.share) {
                  navigator.share({ title: 'MBTI 결과', text, url: window.location.href });
                } else {
                  alert('결과가 복사되었습니다!');
                }
              }}
              className="w-full py-5 text-3xl font-bold bg-[#FBBC05] text-zinc-900 rounded-2xl hand-drawn-border btn-press transition-all"
            >
              결과 공유하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
