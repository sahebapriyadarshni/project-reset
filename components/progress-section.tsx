import { Card, CardContent } from "@/components/ui/card"
import { Camera } from "lucide-react"

const progressEntries = [
  { date: "Week 1", caption: "Starting point — committed to the journey" },
  { date: "Week 4", caption: "Building consistency — feeling stronger" },
  { date: "Week 8", caption: "Progress showing — trust the process" },
]

export function ProgressSection() {
  return (
    <section className="mb-20">
      <h2 className="font-serif text-3xl font-medium text-foreground mb-8">
        Progress Journal
      </h2>
      
      <div className="flex flex-col gap-6">
        {progressEntries.map((entry) => (
          <Card 
            key={entry.date} 
            className="border-0 bg-card shadow-sm overflow-hidden"
          >
            <div className="flex aspect-[16/9] items-center justify-center bg-secondary/50">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Camera className="h-8 w-8" />
                <span className="text-sm">Add photo</span>
              </div>
            </div>
            <CardContent className="py-5 px-6">
              <p className="font-medium text-foreground">{entry.date}</p>
              <p className="mt-1 text-sm text-muted-foreground italic">{entry.caption}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
