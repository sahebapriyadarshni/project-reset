import { Card, CardContent } from "@/components/ui/card"

const quotes = [
  "Consistency beats intensity.",
  "Progress, not perfection.",
  "Small steps every day.",
]

const roleModels = [
  {
    name: "Serena Williams",
    quality: "Discipline, resilience, excellence",
  },
  {
    name: "David Goggins",
    quality: "Mental toughness",
  },
  {
    name: "Misty Copeland",
    quality: "Grace and strength",
  },
]

export function InspirationSection() {
  return (
    <section className="mb-8">
      <h2 className="font-serif text-3xl font-medium text-foreground mb-8">
        Inspiration
      </h2>
      
      <div className="flex flex-col gap-4 mb-14">
        {quotes.map((quote) => (
          <Card 
            key={quote} 
            className="border-0 bg-primary/5 shadow-sm"
          >
            <CardContent className="py-8 px-6">
              <p className="font-serif text-xl italic text-foreground/80 text-center">
                "{quote}"
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <h3 className="font-serif text-2xl font-medium text-foreground mb-6">
        Role Models
      </h3>
      
      <div className="flex flex-col gap-4">
        {roleModels.map((model) => (
          <Card 
            key={model.name} 
            className="border-0 bg-card shadow-sm"
          >
            <CardContent className="py-5 px-6">
              <p className="font-medium text-foreground">{model.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{model.quality}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="mt-20 pt-10 border-t border-border text-center">
        <p className="font-serif text-lg text-muted-foreground italic">
          Every day is a new opportunity to reset and grow.
        </p>
      </div>
    </section>
  )
}
