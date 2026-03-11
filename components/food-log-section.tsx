import { Card, CardContent } from "@/components/ui/card"

const meals = [
  { time: "Breakfast", food: "Oats + berries" },
  { time: "Lunch", food: "Chicken salad" },
  { time: "Dinner", food: "Salmon + rice + veggies" },
  { time: "Snack", food: "Protein shake" },
]

export function FoodLogSection() {
  return (
    <section className="mb-20">
      <h2 className="font-serif text-3xl font-medium text-foreground mb-8">
        Food Log
      </h2>
      
      <Card className="border-0 bg-card shadow-sm">
        <CardContent className="py-2 px-6">
          <div className="flex flex-col divide-y divide-border">
            {meals.map((meal) => (
              <div 
                key={meal.time} 
                className="flex items-center justify-between py-5"
              >
                <span className="font-medium text-foreground">{meal.time}</span>
                <span className="text-muted-foreground">{meal.food}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
