import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin } from "lucide-react"

export function LocationSection() {
  return (
    <section id="localizacao" className="py-24">
      <div className="mx-auto px-4 max-w-7xl container">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-bold text-4xl md:text-5xl tracking-tight">Localização</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-lg text-pretty leading-relaxed">
            Venha nos visitar e experimentar os melhores hambúrgueres
          </p>
        </div>

        <div className="mx-auto max-w-md">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                Endereço
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="font-medium text-foreground">R. Pais de Andrade, 700</p>
              <p className="text-muted-foreground">Aclimação - São Paulo, SP</p>
              <p className="text-muted-foreground">CEP: 01531-010</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
