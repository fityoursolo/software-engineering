import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, FileText, TrendingUp } from "lucide-react"
import Link from "next/link"

interface ExamCardProps {
  id: string
  title: string
  subject: string
  grade: string
  duration: number
  questionCount: number
  difficulty: "Easy" | "Medium" | "Hard"
  attempts?: number
}

export function ExamCard({
  id,
  title,
  subject,
  grade,
  duration,
  questionCount,
  difficulty,
  attempts = 0,
}: ExamCardProps) {
  const difficultyColors = {
    Easy: "text-success",
    Medium: "text-chart-3",
    Hard: "text-destructive",
  }

  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg leading-tight text-balance">{title}</CardTitle>
          <span className={`text-xs font-semibold ${difficultyColors[difficulty]}`}>{difficulty}</span>
        </div>
        <div className="flex gap-2 text-xs text-muted-foreground">
          <span className="rounded-full bg-muted px-2 py-1">{subject}</span>
          <span className="rounded-full bg-muted px-2 py-1">{grade}</span>
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="flex flex-col gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{duration} minutes</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <FileText className="h-4 w-4" />
            <span>{questionCount} questions</span>
          </div>
          {attempts > 0 && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              <span>
                {attempts} attempt{attempts !== 1 ? "s" : ""}
              </span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/exam/${id}`}>Start Exam</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
