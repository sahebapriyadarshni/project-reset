import { Card, CardContent } from "@/components/ui/card"

export function HeroSection() {
  return (
    <section className="mb-28 pt-8 text-center">
      <p className="mb-4 text-sm font-medium uppercase tracking-widest text-muted-foreground">
        Your Daily Wellness Journal
      </p>
      <h1 className="font-serif text-6xl font-medium tracking-tight text-foreground md:text-7xl lg:text-8xl">
        Project Reset
      </h1>
      <p className="mt-8 text-xl leading-relaxed text-muted-foreground md:text-2xl">
        A daily space to track goals, movement, fuel, routine and progress.
      </p>
      
      <Card className="mt-16 border-0 bg-secondary/50 shadow-none">
        <CardContent className="py-14 px-10 md:py-16 md:px-14">
          <blockquote className="font-serif text-2xl italic leading-relaxed text-foreground/80 md:text-3xl lg:text-4xl text-balance">
            "Discipline is choosing what you want most over what you want now."
          </blockquote>
          <p className="mt-6 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Daily Mantra
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
