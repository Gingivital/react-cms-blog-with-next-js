import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Layout from "@/components/layout";

const questions = [
  {
    id: "shade",
    question: "How would you describe your current tooth shade?",
    options: [
      { value: "slightly", label: "Slightly yellow", emoji: "🟡" },
      { value: "moderate", label: "Noticeably yellow/grey", emoji: "🟤" },
      { value: "stained", label: "Heavy staining", emoji: "⬛" },
      { value: "bright", label: "Pretty bright already", emoji: "⚪" },
    ],
  },
  {
    id: "cause",
    question: "What's the main cause of your staining?",
    options: [
      { value: "coffee", label: "Coffee or tea", emoji: "☕" },
      { value: "smoking", label: "Smoking", emoji: "🚬" },
      { value: "wine", label: "Red wine or dark foods", emoji: "🍷" },
      { value: "age", label: "Just aging / natural", emoji: "⏳" },
    ],
  },
  {
    id: "sensitivity",
    question: "Do you have sensitive teeth?",
    options: [
      { value: "yes", label: "Yes, quite sensitive", emoji: "😬" },
      { value: "mild", label: "Mild sensitivity sometimes", emoji: "😐" },
      { value: "no", label: "Not at all", emoji: "😊" },
    ],
  },
  {
    id: "budget",
    question: "What's your budget for whitening?",
    options: [
      { value: "low", label: "Under $25", emoji: "💵" },
      { value: "mid", label: "$25 – $50", emoji: "💰" },
      { value: "high", label: "$50 – $100", emoji: "💳" },
      { value: "any", label: "Whatever works best", emoji: "🏆" },
    ],
  },
  {
    id: "timeline",
    question: "How fast do you need results?",
    options: [
      { value: "asap", label: "ASAP — I have an event soon!", emoji: "🎉" },
      { value: "week", label: "Within a week", emoji: "📅" },
      { value: "month", label: "A month is fine", emoji: "🗓️" },
    ],
  },
];

function getRecommendation(answers) {
  if (answers.sensitivity === "yes") {
    return {
      product: "Colgate Optic White ComfortFit",
      reason: "Based on your sensitivity, we recommend a gentler 10% hydrogen peroxide formula that still delivers great results without discomfort.",
      link: "#",
      badge: "Best for Sensitive Teeth",
      tip: "Use a sensitive toothpaste like Sensodyne alongside whitening to reduce any temporary sensitivity.",
    };
  }
  if (answers.shade === "stained" || answers.cause === "smoking") {
    return {
      product: "Snow Teeth Whitening System",
      reason: "Heavy staining needs a professional-strength system. Snow's dual-light LED technology breaks down deep stains that strips can't touch.",
      link: "#",
      badge: "Best for Heavy Staining",
      tip: "Consistency is key — use daily for 21 days for maximum results on heavy staining.",
    };
  }
  return {
    product: "AuraGlow Deluxe Whitening Kit",
    reason: "For your profile, AuraGlow is the clear winner — dentist-grade carbamide peroxide with an LED accelerator delivers 8 shades lighter in just one week.",
    link: "#",
    badge: "Best Overall Pick",
    tip: "Use the kit before bed so the gel has time to work while you sleep.",
  };
}

export default function SmileQuiz() {
  const [step, setStep] = useState(0); // 0 = intro, 1-5 = questions, 6 = result
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);

  const totalSteps = questions.length;
  const currentQuestion = questions[step - 1];
  const isIntro = step === 0;
  const isDone = step > totalSteps;

  function handleStart() {
    setStep(1);
    setSelected(null);
  }

  function handleSelect(value) {
    setSelected(value);
  }

  function handleNext() {
    if (!selected) return;
    const newAnswers = { ...answers, [currentQuestion.id]: selected };
    setAnswers(newAnswers);
    setSelected(null);
    setStep(step + 1);
  }

  function handleRestart() {
    setStep(0);
    setAnswers({});
    setSelected(null);
  }

  const recommendation = isDone ? getRecommendation(answers) : null;
  const progress = isDone ? 100 : isIntro ? 0 : Math.round(((step - 1) / totalSteps) * 100);

  return (
    <Layout>
      <Head>
        <title>Free Smile Quiz — Find Your Perfect Whitening Solution | SmileComeback</title>
        <meta
          name="description"
          content="Answer 5 quick questions and we'll match you with the exact teeth whitening approach that works for your smile."
        />
      </Head>

      <section className="hero-gradient py-20 px-5">
        <div className="container mx-auto max-w-xl">
          <div className="bg-white rounded-3xl shadow-medium overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-500 to-brand-600 px-8 py-6 text-white text-center">
              <p className="text-brand-200 text-sm font-medium mb-1">Free · 60 seconds · No email required</p>
              <h1 className="text-2xl font-extrabold">Find Your Perfect Smile Solution</h1>
            </div>

            {/* Progress bar */}
            {!isIntro && (
              <div className="h-1.5 bg-gray-100">
                <div
                  className="h-full bg-brand-400 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}

            <div className="px-8 py-10">
              {/* Intro */}
              {isIntro && (
                <div className="text-center">
                  <div className="text-6xl mb-6">😁</div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Which whitening solution is right for you?
                  </h2>
                  <p className="text-gray-500 mb-8 leading-relaxed">
                    Answer 5 quick questions about your teeth and goals. We&rsquo;ll give you a personalized recommendation — completely free.
                  </p>
                  <button onClick={handleStart} className="btn-cta w-full justify-center">
                    Start the Quiz →
                  </button>
                  <p className="text-gray-400 text-xs mt-4">No email required. Takes 60 seconds.</p>
                </div>
              )}

              {/* Questions */}
              {!isIntro && !isDone && currentQuestion && (
                <div>
                  <p className="text-xs font-semibold text-brand-500 uppercase tracking-wide mb-2">
                    Question {step} of {totalSteps}
                  </p>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">{currentQuestion.question}</h2>
                  <div className="space-y-3">
                    {currentQuestion.options.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => handleSelect(opt.value)}
                        className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl border-2 text-left transition-all duration-150 ${
                          selected === opt.value
                            ? "border-brand-500 bg-brand-50 text-brand-800"
                            : "border-gray-200 hover:border-brand-300 hover:bg-gray-50 text-gray-700"
                        }`}
                      >
                        <span className="text-2xl">{opt.emoji}</span>
                        <span className="font-medium">{opt.label}</span>
                        {selected === opt.value && (
                          <span className="ml-auto text-brand-500 font-bold">✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={handleNext}
                    disabled={!selected}
                    className={`mt-6 w-full py-3.5 rounded-full font-bold text-base transition-all duration-200 ${
                      selected
                        ? "bg-brand-500 text-white hover:bg-brand-600 shadow-medium"
                        : "bg-gray-100 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    {step === totalSteps ? "See My Results →" : "Next Question →"}
                  </button>
                </div>
              )}

              {/* Results */}
              {isDone && recommendation && (
                <div className="text-center">
                  <div className="w-16 h-16 bg-mint-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                    🎯
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Perfect Match</h2>
                  <span className="inline-block bg-brand-100 text-brand-700 text-xs font-bold px-3 py-1 rounded-full mb-4">
                    {recommendation.badge}
                  </span>
                  <h3 className="text-xl font-extrabold text-brand-600 mb-3">{recommendation.product}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">{recommendation.reason}</p>

                  <div className="bg-mint-50 border border-mint-200 rounded-xl p-4 mb-6 text-left">
                    <p className="text-xs font-bold text-mint-700 uppercase tracking-wide mb-1">Pro Tip</p>
                    <p className="text-sm text-mint-800">{recommendation.tip}</p>
                  </div>

                  <a
                    href={recommendation.link}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="btn-cta w-full justify-center mb-3"
                  >
                    Get {recommendation.product} →
                  </a>
                  <Link href="/teeth-whitening">
                    <a className="block text-brand-600 text-sm font-semibold hover:underline mb-6">
                      Compare all top picks →
                    </a>
                  </Link>

                  <button
                    onClick={handleRestart}
                    className="text-gray-400 text-xs hover:text-gray-600 underline"
                  >
                    Retake the quiz
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
