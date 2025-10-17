"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

interface SubscriptionCardProps {
  title: string
  price: string
  description: string
  features: string[]
  isPopular?: boolean
  buttonText: string
  onButtonClick: () => void
}

export function SubscriptionCard({
  title,
  price,
  description,
  features,
  isPopular = false,
  buttonText,
  onButtonClick,
}: SubscriptionCardProps) {
  return (
    <Card className={`flex flex-col ${isPopular ? "border-accent border-2 shadow-lg" : ""}`}>
      {isPopular && (
        <div className="bg-accent text-accent-foreground text-center py-2 text-sm font-semibold rounded-t-lg">
          Most Popular
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <div className="mt-4">
          <span className="text-4xl font-bold">{price}</span>
          {price !== "Free" && <span className="text-muted-foreground">/month</span>}
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="h-5 w-5 text-success shrink-0 mt-0.5" />
              <span className="text-sm leading-relaxed">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter>
        <Button onClick={onButtonClick} className="w-full" variant={isPopular ? "default" : "outline"}>
          {buttonText}
        </Button>
      </CardFooter>
    </Card>
  )
}
