/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw, 
  Trophy, 
  BookOpen, 
  Lightbulb, 
  AlertCircle,
  ChevronRight,
  GraduationCap,
  Layout,
  Sparkles,
  Loader2
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { QUESTION_BANK } from './questions';
import { Question, UserAnswer, Difficulty, GrammarCategory } from './types';

const QUESTIONS_PER_SESSION = 25;
const POINTS_PER_QUESTION = 4;

export default function App() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isStarted, setIsStarted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [useAI, setUseAI] = useState(false);

  const ai = useMemo(() => new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" }), []);

  const generateAIQuestions = async () => {
    setIsLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: `Generate ${QUESTIONS_PER_SESSION} advanced TOEFL Junior grammar multiple-choice questions. 
        Each question should focus on complex structures like non-finite verbs, relative clauses, subjunctive mood, or absolute constructions.
        Return the result as a JSON array of objects matching this structure:
        {
          "id": string,
          "sentence": "Sentence with ____ for the blank",
          "options": ["A", "B", "C", "D"],
          "correctAnswer": "The correct option string",
          "explanation": {
            "rule": "Grammar rule explanation in Chinese",
            "example": "An example sentence",
            "commonMistake": "Common mistake explanation in Chinese",
            "rewrites": { "OptionA": "Correct sentence using OptionA", ... }
          },
          "difficulty": "高级",
          "category": "One of: 非谓语动词, 定语从句, 状语从句, 名词性从句, 独立主格, 连词辨析, 时态语态, 比较级/最高级"
        }`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                sentence: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctAnswer: { type: Type.STRING },
                explanation: {
                  type: Type.OBJECT,
                  properties: {
                    rule: { type: Type.STRING },
                    example: { type: Type.STRING },
                    commonMistake: { type: Type.STRING },
                    rewrites: { type: Type.OBJECT, additionalProperties: { type: Type.STRING } }
                  }
                },
                difficulty: { type: Type.STRING },
                category: { type: Type.STRING }
              },
              required: ["id", "sentence", "options", "correctAnswer", "explanation", "difficulty", "category"]
            }
          }
        }
      });

      const aiQuestions = JSON.parse(response.text || "[]");
      setQuestions(aiQuestions);
      setUseAI(true);
      startQuizSession(aiQuestions);
    } catch (error) {
      console.error("Failed to generate AI questions", error);
      // Fallback to local bank
      const shuffled = [...QUESTION_BANK].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, QUESTIONS_PER_SESSION);
      setQuestions(selected);
      startQuizSession(selected);
    } finally {
      setIsLoading(false);
    }
  };

  const startQuizSession = (qs: Question[]) => {
    setCurrentIndex(0);
    setUserAnswers([]);
    setIsFinished(false);
    setShowExplanation(false);
    setSelectedOption(null);
    setIsStarted(true);
  };

  const startLocalQuiz = () => {
    const shuffled = [...QUESTION_BANK].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, QUESTIONS_PER_SESSION);
    setQuestions(selected);
    setUseAI(false);
    startQuizSession(selected);
  };

  const currentQuestion = questions[currentIndex];
  const score = userAnswers.filter(a => a.isCorrect).length * POINTS_PER_QUESTION;
  const correctCount = userAnswers.filter(a => a.isCorrect).length;

  const playSound = (type: 'correct' | 'wrong') => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      if (type === 'correct') {
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(880, audioCtx.currentTime); 
        oscillator.frequency.exponentialRampToValueAtTime(1320, audioCtx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.3);
      } else {
        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(220, audioCtx.currentTime); 
        oscillator.frequency.linearRampToValueAtTime(110, audioCtx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.4);
      }
    } catch (e) {
      console.error("Audio playback failed", e);
    }
  };

  const handleAnswer = (option: string) => {
    if (showExplanation || selectedOption) return;
    
    setSelectedOption(option);
    const isCorrect = option === currentQuestion.correctAnswer;
    
    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer: option,
      isCorrect
    };

    setUserAnswers([...userAnswers, newAnswer]);

    if (isCorrect) {
      playSound('correct');
      setTimeout(() => {
        nextQuestion();
      }, 800);
    } else {
      playSound('wrong');
      setShowExplanation(true);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowExplanation(false);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const getEncouragement = (score: number) => {
    if (score === 100) return "完美无缺！你已经完全掌握了这些语法点！";
    if (score >= 80) return "太棒了！你的语法基础非常扎实！";
    if (score >= 60) return "表现不错！继续努力，你一定能取得更好的成绩。";
    return "加油！多看解析，查漏补缺，下次一定会更好。";
  };

  if (!isStarted) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 font-sans">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 md:p-12 text-center border border-slate-100"
        >
          <div className="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <GraduationCap className="w-10 h-10 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">小托福语法填空挑战</h1>
          <p className="text-slate-500 text-lg mb-10 leading-relaxed">
            通过 25 道精选高级真题，强化复杂句法结构辨析能力。<br/>
            支持 AI 智能出题，提供无限题库体验。
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            <button 
              onClick={startLocalQuiz}
              disabled={isLoading}
              className="p-6 bg-white border-2 border-slate-100 hover:border-indigo-200 hover:bg-indigo-50 rounded-2xl transition-all text-left group"
            >
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-indigo-200 transition-colors">
                <BookOpen className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">经典题库</h3>
              <p className="text-xs text-slate-500">从预设的 1000 道高级题目中随机抽取</p>
            </button>
            
            <button 
              onClick={generateAIQuestions}
              disabled={isLoading}
              className="p-6 bg-white border-2 border-indigo-100 hover:border-indigo-300 hover:bg-indigo-50 rounded-2xl transition-all text-left group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-2">
                <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
              </div>
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-indigo-700 transition-colors">
                {isLoading ? <Loader2 className="w-5 h-5 text-white animate-spin" /> : <Sparkles className="w-5 h-5 text-white" />}
              </div>
              <h3 className="font-bold text-slate-900 mb-1">AI 智能出题</h3>
              <p className="text-xs text-slate-500">由 Gemini 实时生成最新高级语法考题</p>
            </button>
          </div>

          <p className="text-xs text-slate-400 italic">
            * 每次练习 25 题，每题 4 分，总分 100 分。
          </p>
        </motion.div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 font-sans">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center border border-slate-100"
        >
          <div className="w-24 h-24 bg-yellow-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <Trophy className="w-12 h-12 text-yellow-500" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">练习完成！</h2>
          <div className="flex justify-center items-baseline gap-2 mb-6">
            <span className="text-7xl font-black text-indigo-600">{score}</span>
            <span className="text-2xl font-bold text-slate-400">/ 100</span>
          </div>
          <p className="text-xl text-slate-600 mb-10 font-medium">
            {getEncouragement(score)}
          </p>
          
          <div className="bg-slate-50 rounded-2xl p-6 mb-10 text-left border border-slate-100">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">答题统计</h3>
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-600">正确题目</span>
              <span className="text-emerald-600 font-bold">{correctCount} / {QUESTIONS_PER_SESSION}</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-500 h-full transition-all duration-1000" 
                style={{ width: `${(correctCount / QUESTIONS_PER_SESSION) * 100}%` }}
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button 
              onClick={() => setIsStarted(false)}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" /> 返回主页
            </button>
            <a 
              href="https://www.ets.org/toefl_junior" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white border-2 border-slate-200 hover:border-indigo-200 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
            >
              <BookOpen className="w-5 h-5" /> 复习资料
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <GraduationCap className="text-indigo-600" /> 小托福语法大师
              {useAI && <span className="text-[10px] bg-indigo-600 text-white px-2 py-0.5 rounded-full flex items-center gap-1 uppercase tracking-tighter"><Sparkles className="w-2 h-2" /> AI Powered</span>}
            </h1>
            <p className="text-slate-500 text-sm">正在进行第 {currentIndex + 1} / {QUESTIONS_PER_SESSION} 题</p>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">当前得分</div>
            <div className="text-2xl font-black text-indigo-600">{score}</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white h-3 rounded-full mb-12 overflow-hidden shadow-sm border border-slate-100">
          <motion.div 
            className="bg-indigo-500 h-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / QUESTIONS_PER_SESSION) * 100}%` }}
            transition={{ type: "spring", stiffness: 50 }}
          />
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden"
          >
            <div className="p-8 md:p-12">
              {/* Tags */}
              <div className="flex gap-2 mb-8">
                <span className="px-3 py-1 bg-rose-50 text-rose-600 rounded-full text-xs font-bold uppercase tracking-wider">
                  {currentQuestion.difficulty}
                </span>
                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider">
                  {currentQuestion.category}
                </span>
              </div>

              {/* Sentence */}
              <div className="mb-12">
                <p className="text-2xl md:text-3xl font-medium text-slate-800 leading-relaxed">
                  {currentQuestion.sentence.split(/_{2,}/).map((part, i, arr) => (
                    <React.Fragment key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <span className={`inline-block min-w-[100px] border-b-2 mx-1 text-center transition-colors ${
                          selectedOption 
                            ? selectedOption === currentQuestion.correctAnswer 
                              ? 'border-emerald-500 text-emerald-600' 
                              : 'border-rose-500 text-rose-600'
                            : 'border-slate-300 text-indigo-600'
                        }`}>
                          {selectedOption || '\u00A0'}
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </p>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedOption === option;
                  const isCorrect = option === currentQuestion.correctAnswer;
                  
                  let buttonClass = "p-5 rounded-2xl text-lg font-semibold transition-all border-2 text-left flex justify-between items-center ";
                  
                  if (!selectedOption) {
                    buttonClass += "bg-white border-slate-100 hover:border-indigo-200 hover:bg-indigo-50 text-slate-600";
                  } else {
                    if (isCorrect) {
                      buttonClass += "bg-emerald-50 border-emerald-500 text-emerald-700";
                    } else if (isSelected) {
                      buttonClass += "bg-rose-50 border-rose-500 text-rose-700";
                    } else {
                      buttonClass += "bg-white border-slate-100 text-slate-300 opacity-50";
                    }
                  }

                  return (
                    <button
                      key={option}
                      onClick={() => handleAnswer(option)}
                      disabled={!!selectedOption}
                      className={buttonClass}
                    >
                      <span>{option}</span>
                      {selectedOption && isCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-500" />}
                      {selectedOption && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-rose-500" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Explanation Card */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="bg-slate-50 border-t border-slate-100"
                >
                  <div className="p-8 md:p-12">
                    <div className="flex items-start gap-4 mb-8">
                      <div className={`p-3 rounded-xl ${selectedOption === currentQuestion.correctAnswer ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                        {selectedOption === currentQuestion.correctAnswer ? <CheckCircle2 /> : <AlertCircle />}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">
                          {selectedOption === currentQuestion.correctAnswer ? '回答正确！' : '需要加强'}
                        </h3>
                        <p className="text-slate-500">正确答案是 <span className="font-bold text-indigo-600">{currentQuestion.correctAnswer}</span></p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-wider">
                          <Lightbulb className="w-4 h-4" /> 语法规则
                        </div>
                        <p className="text-slate-600 leading-relaxed text-sm">{currentQuestion.explanation.rule}</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-wider">
                          <BookOpen className="w-4 h-4" /> 典型例句
                        </div>
                        <p className="text-slate-600 leading-relaxed italic text-sm">"{currentQuestion.explanation.example}"</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-rose-500 font-bold text-sm uppercase tracking-wider">
                          <AlertCircle className="w-4 h-4" /> 常见错误
                        </div>
                        <p className="text-slate-600 leading-relaxed text-sm">{currentQuestion.explanation.commonMistake}</p>
                      </div>
                      {selectedOption && currentQuestion.explanation.rewrites?.[selectedOption] && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm uppercase tracking-wider">
                            <RotateCcw className="w-4 h-4" /> 选项改写
                          </div>
                          <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                            <p className="text-slate-700 text-sm font-medium mb-1">使用 "{selectedOption}" 的正确句子：</p>
                            <p className="text-emerald-700 text-sm italic">"{currentQuestion.explanation.rewrites[selectedOption]}"</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-10 flex justify-end">
                      <button 
                        onClick={nextQuestion}
                        className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-indigo-200"
                      >
                        {currentIndex < questions.length - 1 ? '下一题' : '查看结果'} <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
