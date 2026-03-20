import {
  MapPin,
  Package,
  Banknote,
  Cpu,
  MemoryStick,
  Instagram,
  Gpu,
  CircuitBoard,
  Fan,
  Zap,
  Database,
  PcCase,
  Keyboard,
  SquareArrowUp,
  Mouse,
  Monitor,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ProductImage } from "@/components/ProductImage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const formatted = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(product.price);

  return (
    <Card className="w-full md:w-100 max-w-2xl overflow-hidden">
      <CardContent className="space-y-4">
        {/* Galeria de imagens */}
        <div className="relative">
          <Carousel>
            <CarouselContent>
              {product.images.map((img, i) => (
                <CarouselItem key={i}>
                  <ProductImage
                    src={img}
                    alt={`${product.name} - foto ${i + 1}`}
                    className="w-full rounded-2xl"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            {product.images.length > 1 && (
              <>
                <CarouselPrevious className="left-2" />
                <CarouselNext className="right-2" />
              </>
            )}
          </Carousel>
        </div>
        <Separator />

        <CardHeader>
          <CardTitle className="text-center text-xl">{product.name}</CardTitle>
        </CardHeader>

        <Separator />
        <div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {product.description}
          </p>
        </div>

        <p className="font-stretch-150%">Especificações:</p>

        {/* Computador */}
        <Accordion type="single" collapsible>
          <AccordionItem value="specs">
            <AccordionTrigger className="font-semibold bg-muted px-3">
              Computador
            </AccordionTrigger>
            <AccordionContent>
              {/* Computador */}
              <div className="flex flex-col gap-3 text-sm pt-2">
                {product.processor && (
                  <div className="flex items-center gap-2">
                    <Cpu className="size-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Processador
                      </p>
                      <p className="font-medium">{product.processor}</p>
                    </div>
                  </div>
                )}
                {product.grapicVideo && (
                  <div className="flex items-center gap-2">
                    <Gpu className="size-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Placa de vídeo
                      </p>
                      <div className="flex flex-row gap-2 items-center">
                        <p className="font-medium">{product.grapicVideo}</p>
                        <div className="bg-slate-950 border border-blue-700 p-1 rounded-full">
                          <Package className="stroke-blue-700 size-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {product.motherboard && (
                  <div className="flex items-center gap-2">
                    <CircuitBoard className="size-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Placa mãe</p>
                      <div className="flex flex-row gap-2 items-center">
                        <p className="font-medium">{product.motherboard}</p>
                        <div className="bg-slate-950 border border-blue-700 p-1 rounded-full">
                          <Package className="stroke-blue-700 size-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {product.ram && (
                  <div className="flex items-center gap-2">
                    <MemoryStick className="size-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Memória Ram
                      </p>
                      <p className="font-medium">{product.ram}</p>
                    </div>
                  </div>
                )}
                {product.waterCooler && (
                  <div className="flex items-center gap-2">
                    <Fan className="size-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Water Cooler
                      </p>
                      <div className="flex flex-row gap-2 items-center">
                        <p className="font-medium">{product.waterCooler}</p>
                        <div className="bg-slate-950 border border-blue-700 p-1 rounded-full">
                          <Package className="stroke-blue-700 size-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {product.fans && (
                  <div className="flex items-center gap-2">
                    <Fan className="size-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Fans</p>
                      <div className="flex flex-row gap-2 items-center">
                        <p className="font-medium">{product.fans}</p>
                        <div className="bg-slate-950 border border-blue-700 p-1 rounded-full">
                          <Package className="stroke-blue-700 size-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {product.powerSupply && (
                  <div className="flex items-center gap-2">
                    <Zap className="size-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Fonte</p>
                      <div className="flex flex-row gap-2 items-center">
                        <p className="font-medium">{product.powerSupply}</p>
                        <div className="bg-slate-950 border border-blue-700 p-1 rounded-full">
                          <Package className="stroke-blue-700 size-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {product.storage && (
                  <div className="flex items-center gap-2">
                    <Database className="size-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Armazenamento
                      </p>
                      <p className="font-medium">{product.storage}</p>
                    </div>
                  </div>
                )}
                {product.case && (
                  <div className="flex items-center gap-2">
                    <PcCase className="size-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Gabinete</p>
                      <div className="flex flex-row gap-2 items-center">
                        <p className="font-medium">{product.case}</p>
                        <div className="bg-slate-950 border border-blue-700 p-1 rounded-full">
                          <Package className="stroke-blue-700 size-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Perifericos */}
        <Accordion type="single" collapsible>
          <AccordionItem value="specs">
            <AccordionTrigger className="font-semibold bg-muted px-3">
              Perifericos
            </AccordionTrigger>
            <AccordionContent>
              {/* Computador */}
              <div className="flex flex-col gap-3 text-sm pt-2">
                {product.keyboard && (
                  <div className="flex items-center gap-2">
                    <Keyboard className="size-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Teclado</p>
                      <div className="flex flex-row gap-2 items-center">
                        <p className="font-medium">{product.keyboard}</p>
                        <div className="bg-slate-950 border border-blue-700 p-1 rounded-full">
                          <Package className="stroke-blue-700 size-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {product.keycaps && (
                  <div className="flex items-center gap-2">
                    <SquareArrowUp className="size-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Keycaps</p>
                      <div className="flex flex-row gap-2 items-center">
                        <p className="font-medium">{product.keycaps}</p>
                        <div className="bg-slate-950 border border-blue-700 p-1 rounded-full">
                          <Package className="stroke-blue-700 size-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {product.switch && (
                  <div className="flex items-center gap-2">
                    <CircuitBoard className="size-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Switch</p>
                      <p className="font-medium">{product.switch}</p>
                    </div>
                  </div>
                )}
                {product.mouse && (
                  <div className="flex items-center gap-2">
                    <Mouse className="size-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Mouse</p>
                      <div className="flex flex-row gap-2 items-center">
                        <div className="flex flex-row gap-2 items-center">
                          <p className="font-medium">{product.mouse}</p>
                          <div className="bg-slate-950 border border-blue-700 p-1 rounded-full">
                            <Package className="stroke-blue-700 size-4" />
                          </div>
                          <p className="px-2 bg-yellow-950 text-yellow-400 border border-yellow-400 text-[10px] w-fit rounded-md">
                            NUNCA USADO
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {product.monitor && (
                  <div className="flex items-center gap-2">
                    <Monitor className="size-4 text-muted-foreground shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground">Monitor</p>
                      <p className="font-medium">{product.monitor}</p>
                    </div>
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <Separator />

        {/* Localização e Envio */}
        <div className="flex flex-col sm:flex-row gap-4 text-sm">
          <div className="flex items-center gap-2 flex-1">
            <MapPin className="size-4 text-muted-foreground shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Localização</p>
              <p className="font-medium">Itaquera SP</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-1">
            <Package className="size-4 text-muted-foreground shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Envio</p>
              <p className="font-medium">Somente retirada</p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Preço */}
        <div className="text-center border-2 border-violet-700 rounded-md py-3">
          <p className="text-3xl font-semibold ">{formatted}</p>
        </div>

        {/* Formas de pagamento */}
        <div className="space-y-2">
          <h4 className="font-stretch-150%">Formas de pagamento:</h4>
          <div className="space-y-2">
            {product.payment.includes("pix") && (
              <div className="flex items-center gap-3 rounded-lg border border-green-700 p-3">
                <div className="flex items-center justify-center size-8 rounded-full bg-green-950 border border-green-700">
                  <Banknote className="size-4 text-green-700" />
                </div>
                <div>
                  <p className="text-sm font-medium">PIX</p>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-700 font-semibold">
                      {formatted}
                    </span>{" "}
                    à vista
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <Separator />

        {/* Botão de contato */}
        <Button
          asChild
          size="lg"
          className="w-full bg-violet-700 hover:bg-violet-800 text-white"
        >
          <a
            href="https://www.instagram.com/caioulo/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram className="size-5" />
            Entrar em contato via Instagram
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}
