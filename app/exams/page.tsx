"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ExamCard } from "@/components/exam-card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { Search } from "lucide-react"

// Mock exam data
const mockExams = [
  {
    id: "1",
    title: "Business Math Fundamentals",
    subject: "Mathematics",
    grade: "Grade 11",
    duration: 60,
    questionCount: 50,
    difficulty: "Medium" as const,
    attempts: 2,
  },
  {
    id: "2",
    title: "Accounting Principles - Basic",
    subject: "Accounting",
    grade: "Grade 11",
    duration: 90,
    questionCount: 80,
    difficulty: "Easy" as const,
    attempts: 1,
  },
  {
    id: "3",
    title: "Economics Theory Advanced",
    subject: "Economics",
    grade: "Grade 12",
    duration: 120,
    questionCount: 100,
    difficulty: "Hard" as const,
    attempts: 0,
  },
  {
    id: "4",
    title: "Business Management Essentials",
    subject: "Management",
    grade: "Grade 11",
    duration: 75,
    questionCount: 60,
    difficulty: "Medium" as const,
    attempts: 3,
  },
  {
    id: "5",
    title: "Financial Accounting Intermediate",
    subject: "Accounting",
    grade: "Grade 12",
    duration: 90,
    questionCount: 75,
    difficulty: "Hard" as const,
    attempts: 1,
  },
  {
    id: "6",
    title: "Microeconomics Basics",
    subject: "Economics",
    grade: "Grade 11",
    duration: 60,
    questionCount: 50,
    difficulty: "Easy" as const,
    attempts: 0,
  },
]

export default function ExamsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGrade, setSelectedGrade] = useState("all")
  const [selectedSubject, setSelectedSubject] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")

  const filteredExams = mockExams.filter((exam) => {
    const matchesSearch = exam.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGrade = selectedGrade === "all" || exam.grade === selectedGrade
    const matchesSubject = selectedSubject === "all" || exam.subject === selectedSubject
    const matchesDifficulty = selectedDifficulty === "all" || exam.difficulty === selectedDifficulty

    return matchesSearch && matchesGrade && matchesSubject && matchesDifficulty
  })

  return (
    <div className="flex min-h-screen flex-col">
      <Header isAuthenticated={true} />

      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Browse Exams</h1>
            <p className="text-muted-foreground">Find the perfect practice test for your preparation</p>
          </div>

          {/* Filters */}
          <div className="mb-8 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search exams..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="grade-filter">Grade Level</Label>
                <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                  <SelectTrigger id="grade-filter">
                    <SelectValue placeholder="All Grades" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Grades</SelectItem>
                    <SelectItem value="Grade 11">Grade 11</SelectItem>
                    <SelectItem value="Grade 12">Grade 12</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject-filter">Subject</Label>
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger id="subject-filter">
                    <SelectValue placeholder="All Subjects" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Subjects</SelectItem>
                    <SelectItem value="Mathematics">Mathematics</SelectItem>
                    <SelectItem value="Accounting">Accounting</SelectItem>
                    <SelectItem value="Economics">Economics</SelectItem>
                    <SelectItem value="Management">Management</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="difficulty-filter">Difficulty</Label>
                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger id="difficulty-filter">
                    <SelectValue placeholder="All Levels" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="Easy">Easy</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">
              Showing {filteredExams.length} exam{filteredExams.length !== 1 ? "s" : ""}
            </p>
          </div>

          {filteredExams.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredExams.map((exam) => (
                <ExamCard key={exam.id} {...exam} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-lg font-medium mb-2">No exams found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
