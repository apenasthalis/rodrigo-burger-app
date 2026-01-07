import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const menuItems = [
  {
    name: "Rodrigo Classic",
    description: "Blend especial 180g, queijo cheddar, alface, tomate, cebola roxa e molho especial",
    price: "R$ 28,00",
    image: "/classic-cheeseburger-with-lettuce-tomato-onion.jpg",
  },
  {
    name: "Bacon Lovers",
    description: "Blend 180g, bacon crocante, queijo, cebola caramelizada e barbecue",
    price: "R$ 32,00",
    image: "/bacon-burger-with-caramelized-onions.jpg",
  },
  {
    name: "Veggie Supreme",
    description: "Hambúrguer vegetal, queijo vegano, rúcula, tomate seco e maionese de alho",
    price: "R$ 26,00",
    image: "/veggie-burger-with-arugula.jpg",
  },
  {
    name: "Double Smash",
    description: "Dois smash burgers 100g cada, queijo americano, picles e mostarda",
    price: "R$ 35,00",
    image: "/double-smash-burger-with-cheese.jpg",
  },
  {
    name: "Spicy Hot",
    description: "Blend 180g, pimenta jalapeño, queijo pepper jack, cebola roxa e molho picante",
    price: "R$ 30,00",
    image: "/spicy-burger-with-jalapeno-peppers.jpg",
  },
  {
    name: "Premium Gourmet",
    description: "Blend premium 200g, queijo brie, rúcula, cebola crispy e geleia de pimenta",
    price: "R$ 38,00",
    image: "/gourmet-burger-with-brie-cheese-arugula.jpg",
  },
]

export function MenuSection() {
  return (
    <section id="cardapio" className="py-24 bg-secondary/30">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Nosso Cardápio</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty leading-relaxed">
            Hambúrgueres artesanais feitos com ingredientes frescos e de qualidade
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <Card
              key={item.name}
              className="border-border/50 hover:border-primary/50 transition-colors overflow-hidden group"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold">{item.name}</h3>
                  <span className="text-primary font-bold text-lg">{item.price}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
