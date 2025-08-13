import Image from "next/image";

export default function DemoPage() {
  const mockInterviews = [
    {
      id: "1",
      role: "Frontend Developer",
      type: "Technical",
      techstack: ["React", "TypeScript", "Next.js"],
      createdAt: new Date(),
      totalScore: 85,
      finalAssessment: "Excellent performance! You demonstrated strong knowledge of React concepts and modern JavaScript. Your problem-solving approach was methodical and efficient."
    },
    {
      id: "2", 
      role: "Data Scientist",
      type: "Mixed",
      techstack: ["Python", "TensorFlow", "SQL"],
      createdAt: new Date(),
      totalScore: 72,
      finalAssessment: "Good grasp of machine learning fundamentals. Consider strengthening your knowledge in deep learning architectures and data preprocessing techniques."
    },
    {
      id: "3",
      role: "UX Designer", 
      type: "Behavioral",
      techstack: ["Figma", "Adobe XD", "Sketch"],
      createdAt: new Date(),
      totalScore: null,
      finalAssessment: null
    }
  ];

  const InterviewCard = ({ interview }: { interview: any }) => {
    const normalizedType = /mix/gi.test(interview.type) ? "Mixed" : interview.type;
    
    const badgeColor = {
      Behavioral: "bg-gradient-to-r from-accent-100 to-electric-100",
      Mixed: "bg-gradient-to-r from-primary-200 to-accent-100", 
      Technical: "bg-gradient-to-r from-electric-200 to-primary-300",
    }[normalizedType] || "bg-gradient-to-r from-light-600 to-light-800";

    const scoreColor = interview.totalScore 
      ? interview.totalScore >= 80 
        ? "text-success-100" 
        : interview.totalScore >= 60 
          ? "text-accent-100" 
          : "text-destructive-100"
      : "text-light-400";

    return (
      <div className="card-border w-[380px] max-sm:w-full min-h-96 hover:scale-105 transition-transform duration-300">
        <div className="card-interview group">
          <div className="relative">
            {/* Type Badge */}
            <div className={`absolute top-0 right-0 w-fit px-4 py-2 rounded-bl-xl rounded-tr-2xl backdrop-blur-sm border-b border-l border-glass-100 ${badgeColor}`}>
              <p className="badge-text text-white font-bold">{normalizedType}</p>
            </div>

            {/* Cover Image with enhanced styling */}
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-200/20 to-accent-100/20 rounded-full blur-xl"></div>
              <div className="relative z-10 w-[100px] h-[100px] rounded-full bg-gradient-to-r from-primary-200 to-accent-100 border-2 border-glass-200 shadow-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-white">{interview.role.charAt(0)}</span>
              </div>
            </div>

            {/* Interview Role with gradient text */}
            <h3 className="mt-6 capitalize bg-gradient-to-r from-light-100 to-light-200 bg-clip-text text-transparent font-bold text-xl">
              {interview.role} Interview
            </h3>

            {/* Date & Score with enhanced styling */}
            <div className="flex flex-row gap-6 mt-4">
              <div className="flex flex-row gap-2 items-center px-3 py-1 rounded-full bg-dark-300/50 border border-glass-100">
                <svg className="w-4 h-4 text-accent-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-sm text-light-200">Jan 15, 2025</p>
              </div>

              <div className="flex flex-row gap-2 items-center px-3 py-1 rounded-full bg-dark-300/50 border border-glass-100">
                <svg className="w-4 h-4 text-primary-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
                <p className={`text-sm font-bold ${scoreColor}`}>
                  {interview.totalScore || "---"}/100
                </p>
              </div>
            </div>

            {/* Enhanced Feedback section */}
            <div className="mt-6 p-4 rounded-xl bg-dark-300/30 border border-glass-100 backdrop-blur-sm">
              <p className="line-clamp-3 text-light-200 text-sm leading-relaxed">
                {interview.finalAssessment ||
                  "You haven't taken this interview yet. Take it now to improve your skills and get AI-powered feedback."}
              </p>
            </div>
          </div>

          <div className="flex flex-row justify-between items-center mt-6">
            <div className="flex gap-2">
              {interview.techstack?.slice(0, 3).map((tech: string, idx: number) => (
                <div key={idx} className="px-2 py-1 bg-primary-200/20 border border-primary-200/30 rounded-lg text-xs text-primary-200">
                  {tech}
                </div>
              ))}
            </div>

            <button className="btn-primary group">
              <span className="flex items-center gap-2">
                <span>{interview.totalScore ? "Check Feedback" : "View Interview"}</span>
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen pattern">
      <div className="root-layout">
        {/* Enhanced Navigation */}
        <nav className="flex items-center justify-between mb-8 p-6 rounded-2xl border border-glass-100 bg-dark-200/50 backdrop-blur-sm">
          <div className="flex items-center gap-3 group">
            <div className="p-2 rounded-xl bg-gradient-to-r from-primary-200 to-accent-100 shadow-glow group-hover:shadow-glow-accent transition-all duration-300">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-primary-100 to-accent-100 bg-clip-text text-transparent">
              PrepWise
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-dark-300/50 border border-glass-100">
              <div className="w-2 h-2 rounded-full bg-success-100 animate-pulse"></div>
              <span className="text-sm text-light-200">AI Ready</span>
            </div>
          </div>
        </nav>

        <div className="animate-fadeIn">
          {/* Enhanced Hero Section */}
          <section className="card-cta animate-slideUp">
            <div className="flex flex-col gap-6 max-w-2xl z-10">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                  Get Interview-Ready with{' '}
                  <span className="bg-gradient-to-r from-primary-100 via-accent-100 to-electric-100 bg-clip-text text-transparent">
                    AI-Powered Practice
                  </span>{' '}
                  & Feedback
                </h1>
                <p className="text-xl text-light-200 leading-relaxed">
                  Practice real interview questions & get instant feedback to land your dream job
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <button className="btn-primary max-sm:w-full group">
                  <span className="flex items-center gap-2">
                    <span>Start an Interview</span>
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </button>
                
                <button className="btn-secondary">
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 00-2-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    View Dashboard
                  </span>
                </button>
              </div>
              
              <div className="flex items-center gap-6 mt-4 text-sm text-light-300">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-success-100"></div>
                  <span>AI-Powered Feedback</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent-100"></div>
                  <span>Real Interview Questions</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-electric-100"></div>
                  <span>Instant Results</span>
                </div>
              </div>
            </div>

            <div className="relative animate-float max-sm:hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-200/20 to-accent-100/20 rounded-full blur-3xl"></div>
              <div className="relative z-10 w-[450px] h-[450px] bg-gradient-to-br from-primary-200/20 to-accent-100/20 rounded-full flex items-center justify-center border border-primary-200/30">
                <svg className="w-64 h-64 text-primary-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
            </div>
          </section>

          {/* Interview Cards Section */}
          <section className="flex flex-col gap-8 mt-16 animate-fadeIn">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-light-100 to-light-300 bg-clip-text text-transparent">
                Your Interviews
              </h2>
              <div className="flex-1 h-px bg-gradient-to-r from-primary-200/50 to-transparent"></div>
            </div>

            <div className="interviews-section">
              {mockInterviews.map((interview, index) => (
                <div 
                  key={interview.id} 
                  className="animate-slideUp"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <InterviewCard interview={interview} />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}