"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface QuestionDisplayProps {
  questionNumber: number
  totalQuestions: number
  question: string
  options: string[]
  selectedAnswer?: string
  onAnswerChange: (answer: string) => void
}

export function QuestionDisplay({
  questionNumber,
  totalQuestions,
  question,
  options,
  selectedAnswer,
  onAnswerChange,
}: QuestionDisplayProps) {
  return (
    <Card className="border-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base text-muted-foreground">
            Question {questionNumber} of {totalQuestions}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-lg font-medium leading-relaxed text-balance">{question}</p>

        <RadioGroup value={selectedAnswer} onValueChange={onAnswerChange}>
          <div className="space-y-3">
            {options.map((option, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-lg border border-border p-4 hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <RadioGroupItem value={option} id={`option-${index}`} className="mt-0.5" />
                <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-sm leading-relaxed">
                  {option}
                </Label>
              </div>
            ))}
          </div>
        </RadioGroup>
      </CardContent>
    </Card>
  )
}
