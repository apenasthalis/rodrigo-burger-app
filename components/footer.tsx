export function Footer() {
  return (
    <footer className="border-t border-border/40 py-8">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center text-muted-foreground text-sm">
          <p className="mb-2">© {new Date().getFullYear()} Rodrigo Burger. Todos os direitos reservados.</p>
          <p>Feito com paixão e muito sabor</p>
        </div>
      </div>
    </footer>
  )
}
