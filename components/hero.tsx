import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />

      <div className="container max-w-7xl mx-auto relative z-10 text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-balance">
          Os melhores
          <br />
          <span className="text-primary">hambúrgueres</span>
          <br />
          da cidade
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty leading-relaxed">
          Ingredientes selecionados, receitas exclusivas e muito sabor em cada mordida.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild>
            <a href="#cardapio">Ver Cardápio</a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#contato">Fazer Pedido</a>
          </Button>
        </div>
      </div>

      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>
    </section>
  )
}
