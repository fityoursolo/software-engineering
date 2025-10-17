import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SubscriptionCard } from "@/components/subscription-card"
import Link from "next/link"
import { BookOpen, Clock, TrendingUp, Award, BarChart3, Target } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header isAuthenticated={false} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-4xl text-center space-y-8">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-balance">
              Master your ABM exams with confidence
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed md:text-xl">
              Practice with timed mock tests, get instant feedback, and track your progress with detailed analytics.
              Your path to exam success starts here.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="text-base">
                <Link href="/auth?mode=signup">Start Free Trial</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base bg-transparent">
                <Link href="/exams">Browse Exams</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y border-border bg-muted/30">
          <div className="container mx-auto px-4 py-12">
            <div className="grid gap-8 md:grid-cols-3">
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-accent">500+</div>
                <div className="text-sm text-muted-foreground">Practice Tests Available</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-accent">50K+</div>
                <div className="text-sm text-muted-foreground">Students Preparing</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-accent">95%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="container mx-auto px-4 py-20">
          <div className="mx-auto max-w-2xl text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
              Everything you need to succeed
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Comprehensive tools designed to help you prepare effectively for your ABM exams.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Timed Practice Tests</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Simulate real exam conditions with accurate timers and question formats to build your time management
                  skills.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <Target className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Instant Feedback</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Get immediate results with detailed explanations to understand your mistakes and learn from them.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <BarChart3 className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Performance Analytics</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Track your progress over time with detailed charts showing score trends and topic-wise performance.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <BookOpen className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Comprehensive Coverage</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Access hundreds of practice tests covering all ABM subjects and grade levels.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Adaptive Learning</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Get personalized recommendations based on your performance to focus on areas that need improvement.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Percentile Rankings</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  See how you compare with other students taking the same tests to gauge your competitive standing.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="border-t border-border bg-muted/30">
          <div className="container mx-auto px-4 py-20">
            <div className="mx-auto max-w-2xl text-center space-y-4 mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">Choose your plan</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Start free and upgrade when you need advanced features.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
              <SubscriptionCard
                title="Free"
                price="Free"
                description="Perfect for getting started"
                features={[
                  "5 practice tests per month",
                  "Basic performance tracking",
                  "Instant results and scoring",
                  "Community support",
                ]}
                buttonText="Get Started"
                onButtonClick={() => {}}
              />

              <SubscriptionCard
                title="Premium"
                price="$9.99"
                description="For serious exam preparation"
                features={[
                  "Unlimited practice tests",
                  "Advanced analytics dashboard",
                  "Detailed performance insights",
                  "Topic-wise breakdown",
                  "Score history and trends",
                  "Priority support",
                  "Downloadable reports",
                ]}
                isPopular
                buttonText="Upgrade to Premium"
                onButtonClick={() => {}}
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="mx-auto max-w-3xl text-center space-y-8 rounded-2xl border border-border bg-card p-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">Ready to ace your exams?</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Join thousands of students who are already preparing smarter with our platform.
            </p>
            <Button asChild size="lg" className="text-base">
              <Link href="/auth?mode=signup">Start Your Free Trial</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
