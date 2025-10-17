"use client"

import { QuestionDisplay } from "@/components/question-display"
import { Timer } from "@/components/timer"
import { ProgressBar } from "@/components/progress-bar"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight, Flag } from "lucide-react"

// Mock exam data
const mockExamData = {
  id: "1",
  title: "Business Math Fundamentals",
  duration: 60,
  questions: [
    {
      id: "q1",
      question: "What is the formula for calculating compound interest?",
      options: ["A = P(1 + r)^t", "A = P(1 + rt)", "A = Prt", "A = P + rt"],
    },
    {
      id: "q2",
      question: "In a balance sheet, which of the following is considered a current asset?",
      options: ["Land and buildings", "Accounts receivable", "Long-term investments", "Equipment"],
    },
    {
      id: "q3",
      question: "What does ROI stand for in business?",
      options: ["Return on Investment", "Rate of Interest", "Revenue over Income", "Risk of Investment"],
    },
    {
      id: "q4",
      question: "Which financial statement shows a company's profitability over a period?",
      options: ["Balance Sheet", "Cash Flow Statement", "Income Statement", "Statement of Retained Earnings"],
    },
    {
      id: "q5",
      question: "What is the break-even point in business?",
      options: [
        "When total revenue equals total costs",
        "When profit is maximized",
        "When sales are highest",
        "When expenses are lowest",
      ],
    },
  ],
}

export default function ExamPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [showSubmitDialog, setShowSubmitDialog] = useState(false)
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set())

  const currentQuestion = mockExamData.questions[currentQuestionIndex]
  const totalQuestions = mockExamData.questions.length
  const answeredCount = Object.keys(answers).length

  const handleAnswerChange = (answer: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: answer,
    }))
  }

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
    }
  }

  const handleTimeUp = useCallback(() => {
    // Auto-submit when time runs out
    router.push(`/results/${params.id}`)
  }, [params.id, router])

  const handleSubmit = () => {
    setShowSubmitDialog(false)
    // In a real app, submit answers to backend here
    console.log("Submitting answers:", answers)
    router.push(`/results/${params.id}`)
  }

  const toggleFlag = () => {
    setFlaggedQuestions((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(currentQuestionIndex)) {
        newSet.delete(currentQuestionIndex)
      } else {
        newSet.add(currentQuestionIndex)
      }
      return newSet
    })
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Minimal Header for Distraction-Free Experience */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold">{mockExamData.title}</h1>
          </div>
          <div className="flex items-center gap-4">
            <Timer durationInMinutes={mockExamData.duration} onTimeUp={handleTimeUp} />
            <Button variant="destructive" onClick={() => setShowSubmitDialog(true)}>
              Submit Exam
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mx-auto max-w-4xl space-y-6">
          {/* Progress */}
          <ProgressBar current={answeredCount} total={totalQuestions} label="Questions Answered" />

          {/* Question Display */}
          <QuestionDisplay
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={totalQuestions}
            question={currentQuestion.question}
            options={currentQuestion.options}
            selectedAnswer={answers[currentQuestion.id]}
            onAnswerChange={handleAnswerChange}
          />

          {/* Navigation */}
          <div className="flex items-center justify-between gap-4">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className="bg-transparent"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>

            <Button
              variant="outline"
              onClick={toggleFlag}
              className={`bg-transparent ${flaggedQuestions.has(currentQuestionIndex) ? "border-chart-3 text-chart-3" : ""}`}
            >
              <Flag className="h-4 w-4 mr-2" />
              {flaggedQuestions.has(currentQuestionIndex) ? "Unflag" : "Flag for Review"}
            </Button>

            <Button onClick={handleNext} disabled={currentQuestionIndex === totalQuestions - 1}>
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>

          {/* Question Navigator */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-sm font-semibold mb-4">Question Navigator</h3>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {mockExamData.questions.map((q, index) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`aspect-square rounded-md border text-sm font-medium transition-colors ${
                    index === currentQuestionIndex
                      ? "border-accent bg-accent text-accent-foreground"
                      : answers[q.id]
                        ? "border-success bg-success/10 text-success hover:bg-success/20"
                        : flaggedQuestions.has(index)
                          ? "border-chart-3 bg-chart-3/10 text-chart-3 hover:bg-chart-3/20"
                          : "border-border hover:bg-muted"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded border border-success bg-success/10" />
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded border border-chart-3 bg-chart-3/10" />
                <span>Flagged</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded border border-border" />
                <span>Not Answered</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Submit Confirmation Dialog */}
      <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit Exam?</DialogTitle>
            <DialogDescription>
              You have answered {answeredCount} out of {totalQuestions} questions.
              {answeredCount < totalQuestions && (
                <span className="block mt-2 text-chart-3">
                  Warning: You have {totalQuestions - answeredCount} unanswered question
                  {totalQuestions - answeredCount !== 1 ? "s" : ""}.
                </span>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setShowSubmitDialog(false)} className="bg-transparent">
              Continue Exam
            </Button>
            <Button onClick={handleSubmit}>Submit Exam</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
