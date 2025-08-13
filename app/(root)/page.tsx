import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import InterviewCard from "@/components/InterviewCard";

import { getCurrentUser } from "@/lib/actions/auth.action";
import {
  getInterviewsByUserId,
  getLatestInterviews,
} from "@/lib/actions/general.action";

async function Home() {
  const user = await getCurrentUser();

  const [userInterviews, allInterview] = await Promise.all([
    getInterviewsByUserId(user?.id!),
    getLatestInterviews({ userId: user?.id! }),
  ]);

  const hasPastInterviews = userInterviews?.length! > 0;
  const hasUpcomingInterviews = allInterview?.length! > 0;

  return (
    <>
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
            <Button asChild className="btn-primary max-sm:w-full group">
              <Link href="/interview" className="flex items-center gap-2">
                <span>Start an Interview</span>
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </Button>
            
            <Button asChild className="btn-secondary">
              <Link href="#interviews" className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 00-2-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                View Dashboard
              </Link>
            </Button>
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
          <Image
            src="/robot.png"
            alt="AI Interview Assistant"
            width={450}
            height={450}
            className="relative z-10 drop-shadow-2xl"
          />
        </div>
      </section>

      <section id="interviews" className="flex flex-col gap-8 mt-16 animate-fadeIn">
        <div className="flex items-center gap-4">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-light-100 to-light-300 bg-clip-text text-transparent">
            Your Interviews
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-primary-200/50 to-transparent"></div>
        </div>

        <div className="interviews-section">
          {hasPastInterviews ? (
            userInterviews?.map((interview, index) => (
              <div 
                key={interview.id} 
                className="animate-slideUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <InterviewCard
                  userId={user?.id}
                  interviewId={interview.id}
                  role={interview.role}
                  type={interview.type}
                  techstack={interview.techstack}
                  createdAt={interview.createdAt}
                />
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-16 px-8 rounded-2xl border border-glass-100 bg-dark-200/30 backdrop-blur-sm">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary-200/20 to-accent-100/20 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-light-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-light-300 text-center text-lg">You haven&apos;t taken any interviews yet</p>
              <p className="text-light-400 text-center text-sm mt-2">Start your first interview to begin improving your skills</p>
            </div>
          )}
        </div>
      </section>

      <section className="flex flex-col gap-8 mt-16 animate-fadeIn">
        <div className="flex items-center gap-4">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-light-100 to-light-300 bg-clip-text text-transparent">
            Available Interviews
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-accent-100/50 to-transparent"></div>
        </div>

        <div className="interviews-section">
          {hasUpcomingInterviews ? (
            allInterview?.map((interview, index) => (
              <div 
                key={interview.id} 
                className="animate-slideUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <InterviewCard
                  userId={user?.id}
                  interviewId={interview.id}
                  role={interview.role}
                  type={interview.type}
                  techstack={interview.techstack}
                  createdAt={interview.createdAt}
                />
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-16 px-8 rounded-2xl border border-glass-100 bg-dark-200/30 backdrop-blur-sm">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-accent-100/20 to-electric-100/20 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-light-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-light-300 text-center text-lg">No interviews available right now</p>
              <p className="text-light-400 text-center text-sm mt-2">Check back later for new interview opportunities</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Home;
