import dayjs from "dayjs";
import Link from "next/link";
import Image from "next/image";

import { Button } from "./ui/button";
import DisplayTechIcons from "./DisplayTechIcons";

import { cn, getRandomInterviewCover } from "@/lib/utils";
import { getFeedbackByInterviewId } from "@/lib/actions/general.action";

const InterviewCard = async ({
  interviewId,
  userId,
  role,
  type,
  techstack,
  createdAt,
}: InterviewCardProps) => {
  const feedback =
    userId && interviewId
      ? await getFeedbackByInterviewId({
          interviewId,
          userId,
        })
      : null;

  const normalizedType = /mix/gi.test(type) ? "Mixed" : type;

  const badgeColor =
    {
      Behavioral: "bg-gradient-to-r from-accent-100 to-electric-100",
      Mixed: "bg-gradient-to-r from-primary-200 to-accent-100", 
      Technical: "bg-gradient-to-r from-electric-200 to-primary-300",
    }[normalizedType] || "bg-gradient-to-r from-light-600 to-light-800";

  const formattedDate = dayjs(
    feedback?.createdAt || createdAt || Date.now()
  ).format("MMM D, YYYY");

  const scoreColor = feedback?.totalScore 
    ? feedback.totalScore >= 80 
      ? "text-success-100" 
      : feedback.totalScore >= 60 
        ? "text-accent-100" 
        : "text-destructive-100"
    : "text-light-400";

  return (
    <div className="card-border w-[380px] max-sm:w-full min-h-96 hover:scale-105 transition-transform duration-300">
      <div className="card-interview group">
        <div className="relative">
          {/* Type Badge */}
          <div
            className={cn(
              "absolute top-0 right-0 w-fit px-4 py-2 rounded-bl-xl rounded-tr-2xl backdrop-blur-sm border-b border-l border-glass-100",
              badgeColor
            )}
          >
            <p className="badge-text text-white font-bold">{normalizedType}</p>
          </div>

          {/* Cover Image with enhanced styling */}
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-200/20 to-accent-100/20 rounded-full blur-xl"></div>
            <Image
              src={getRandomInterviewCover()}
              alt="Interview cover"
              width={100}
              height={100}
              className="relative z-10 rounded-full object-cover size-[100px] border-2 border-glass-200 shadow-lg"
            />
          </div>

          {/* Interview Role with gradient text */}
          <h3 className="mt-6 capitalize bg-gradient-to-r from-light-100 to-light-200 bg-clip-text text-transparent font-bold text-xl">
            {role} Interview
          </h3>

          {/* Date & Score with enhanced styling */}
          <div className="flex flex-row gap-6 mt-4">
            <div className="flex flex-row gap-2 items-center px-3 py-1 rounded-full bg-dark-300/50 border border-glass-100">
              <svg className="w-4 h-4 text-accent-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-sm text-light-200">{formattedDate}</p>
            </div>

            <div className="flex flex-row gap-2 items-center px-3 py-1 rounded-full bg-dark-300/50 border border-glass-100">
              <svg className="w-4 h-4 text-primary-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
              <p className={cn("text-sm font-bold", scoreColor)}>
                {feedback?.totalScore || "---"}/100
              </p>
            </div>
          </div>

          {/* Enhanced Feedback section */}
          <div className="mt-6 p-4 rounded-xl bg-dark-300/30 border border-glass-100 backdrop-blur-sm">
            <p className="line-clamp-3 text-light-200 text-sm leading-relaxed">
              {feedback?.finalAssessment ||
                "You haven't taken this interview yet. Take it now to improve your skills and get AI-powered feedback."}
            </p>
          </div>
        </div>

        <div className="flex flex-row justify-between items-center mt-6">
          <DisplayTechIcons techStack={techstack} />

          <Button className="btn-primary group">
            <Link
              href={
                feedback
                  ? `/interview/${interviewId}/feedback`
                  : `/interview/${interviewId}`
              }
              className="flex items-center gap-2"
            >
              <span>{feedback ? "Check Feedback" : "View Interview"}</span>
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InterviewCard;
