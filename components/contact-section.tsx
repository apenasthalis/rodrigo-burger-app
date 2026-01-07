import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, Mail, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

const contactInfo = [
  {
    icon: Phone,
    label: "Telefone",
    value: "(11) 98335-2360",
    link: "tel:+5511983352360",
  },
  {
    icon: Mail,
    label: "Email",
    value: "rodrigoburger224@gmail.com",
    link: "mailto:rodrigoburger224@gmail.com",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@rodrigoburgersp",
    link: "https://instagram.com/rodrigoburgersp",
  },
]

export function ContactSection() {
  return (
    <section id="contato" className="py-24">
      <div className="mx-auto px-4 max-w-7xl container">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-bold text-4xl md:text-5xl tracking-tight">Contato</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-lg text-pretty leading-relaxed">
            Entre em contato conosco para fazer seu pedido ou tirar dúvidas
          </p>
        </div>

        <div className="gap-6 grid md:grid-cols-3 mx-auto max-w-4xl">
          {contactInfo.map((item) => (
            <Card key={item.label} className="border-border/50 hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <item.icon className="w-5 h-5 text-primary" />
                  {item.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="link" className="p-0 h-auto text-foreground hover:text-primary" asChild>
                  <a href={item.link} target="_blank" rel="noopener noreferrer">
                    {item.value}
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
