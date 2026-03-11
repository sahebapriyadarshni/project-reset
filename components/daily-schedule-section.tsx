import { Card, CardContent } from "@/components/ui/card"
import { Sunrise, Sun, Sunset } from "lucide-react"

const schedule = [
  {
    period: "Morning",
    icon: Sunrise,
    items: ["6:00 AM — Wake up", "6:30 AM — Workout", "8:00 AM — Breakfast"],
  },
  {
    period: "Afternoon",
    icon: Sun,
    items: ["12:00 PM — Lunch", "1:00 PM — Deep work", "4:00 PM — Walk"],
  },
  {
    period: "Evening",
    icon: Sunset,
    items: ["7:00 PM — Dinner", "9:00 PM — Wind down", "10:30 PM — Sleep"],
  },
]

export function DailyScheduleSection() {
  return (
    <section className="mb-20">
      <h2 className="font-serif text-3xl font-medium text-foreground mb-8">
        Daily Schedule
      </h2>
      
      <div className="flex flex-col gap-4">
        {schedule.map((block) => (
          <Card 
            key={block.period} 
            className="border-0 bg-card shadow-sm"
          >
            <CardContent className="py-6 px-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/30">
                  <block.icon className="h-4 w-4 text-accent-foreground" />
                </div>
                <h3 className="font-medium text-foreground">{block.period}</h3>
              </div>
              <ul className="flex flex-col gap-2.5 ml-13">
                {block.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
