import { HeroSection } from "@/components/hero-section"
import { GoalsSection } from "@/components/goals-section"
import { FoodLogSection } from "@/components/food-log-section"
import { WorkoutLogSection } from "@/components/workout-log-section"
import { DailyScheduleSection } from "@/components/daily-schedule-section"
import { ProgressSection } from "@/components/progress-section"
import { InspirationSection } from "@/components/inspiration-section"

function SectionDivider() {
  return (
    <div className="my-20 flex items-center justify-center">
      <div className="h-px w-16 bg-border" />
      <div className="mx-4 h-1.5 w-1.5 rounded-full bg-primary/40" />
      <div className="h-px w-16 bg-border" />
    </div>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-6 py-20 md:py-32">
        <HeroSection />
        <SectionDivider />
        <GoalsSection />
        <SectionDivider />
        <FoodLogSection />
        <SectionDivider />
        <WorkoutLogSection />
        <SectionDivider />
        <DailyScheduleSection />
        <SectionDivider />
        <ProgressSection />
        <SectionDivider />
        <InspirationSection />
      </div>
    </main>
  )
}
