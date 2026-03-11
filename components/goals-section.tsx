import { Card, CardContent } from "@/components/ui/card"
import { Footprints, Dumbbell, Salad, Moon } from "lucide-react"

const goals = [
  {
    icon: Footprints,
    title: "Move Daily",
    description: "Walk at least 8k steps or exercise",
  },
  {
    icon: Dumbbell,
    title: "Strength Training",
    description: "Lift weights 4x per week",
  },
  {
    icon: Salad,
    title: "Eat With Intention",
    description: "Prioritize protein and whole foods",
  },
  {
    icon: Moon,
    title: "Sleep Discipline",
    description: "Sleep before midnight",
  },
]

export function GoalsSection() {
  return (
    <section className="mb-20">
      <h2 className="font-serif text-3xl font-medium text-foreground mb-8">
        Goals
      </h2>
      
      <div className="flex flex-col gap-4">
        {goals.map((goal) => (
          <Card 
            key={goal.title} 
            className="border-0 bg-card shadow-sm transition-all duration-300 hover:shadow-md"
          >
            <CardContent className="flex items-center gap-5 py-6 px-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <goal.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">{goal.title}</h3>
                <p className="text-sm text-muted-foreground mt-0.5">{goal.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
