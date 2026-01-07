import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock } from "lucide-react"

const schedule = [
  { day: "Segunda a Quinta", hours: "18:00 - 23:00" },
  { day: "Sexta e Sábado", hours: "18:00 - 00:00" },
  { day: "Domingo", hours: "18:00 - 22:00" },
]

export function HoursSection() {
  return (
    <section id="horarios" className="py-24 bg-secondary/30">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Horários</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty leading-relaxed">
            Estamos abertos para servir você
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Horário de Funcionamento
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {schedule.map((item) => (
                <div
                  key={item.day}
                  className="flex justify-between items-center py-3 border-b border-border/50 last:border-0"
                >
                  <span className="font-medium">{item.day}</span>
                  <span className="text-primary font-semibold">{item.hours}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
