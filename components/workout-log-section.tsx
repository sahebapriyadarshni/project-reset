import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

const workoutDetails = [
  { label: "Workout", value: "Upper body" },
  { label: "Duration", value: "45 min" },
  { label: "Status", value: "Completed", isStatus: true },
  { label: "Notes", value: "Good energy today." },
]

export function WorkoutLogSection() {
  return (
    <section className="mb-20">
      <h2 className="font-serif text-3xl font-medium text-foreground mb-8">
        Workout Log
      </h2>
      
      <Card className="border-0 bg-card shadow-sm">
        <CardContent className="py-2 px-6">
          <div className="flex flex-col divide-y divide-border">
            {workoutDetails.map((detail) => (
              <div 
                key={detail.label} 
                className="flex items-center justify-between py-5"
              >
                <span className="font-medium text-foreground">{detail.label}</span>
                {detail.isStatus ? (
                  <span className="flex items-center gap-2 text-primary">
                    <CheckCircle2 className="h-4 w-4" />
                    {detail.value}
                  </span>
                ) : (
                  <span className="text-muted-foreground">{detail.value}</span>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
