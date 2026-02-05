"use client"
import { Reveal } from "./reveal"
import { Check } from "lucide-react"

const developmentPackages = [
  {
    name: "Landing Page",
    description: "Perfeito para apresentar seu negócio online",
    price: "R$ 800",
    priceRange: "R$ 800 – R$ 1.500",
    popular: false,
    features: [
      "Design moderno e responsivo",
      "Otimização SEO básica",
      "Formulário de contato",
      "Integração redes sociais",
      "Até 2 rodadas de revisão",
      "Entrega em 7-10 dias",
    ],
    note: "Não inclui copywriting e imagens",
  },
  {
    name: "Site Institucional",
    description: "Solução completa para sua empresa",
    price: "R$ 1.800",
    priceRange: "R$ 1.800 – R$ 3.500",
    popular: true,
    features: [
      "Até 5 páginas personalizadas",
      "Design responsivo premium",
      "SEO otimizado",
      "Formulários avançados",
      "Integração com redes sociais",
      "Painel administrativo",
      "Suporte pós-entrega (30 dias)",
    ],
    note: "Não inclui produção de conteúdo",
  },
  {
    name: "E-commerce",
    description: "Loja virtual completa para vender online",
    price: "R$ 3.500",
    priceRange: "R$ 3.500 – R$ 8.000",
    popular: false,
    features: [
      "Catálogo de produtos ilimitado",
      "Carrinho e checkout otimizado",
      "Gateway de pagamento",
      "Painel administrativo completo",
      "Gestão de estoque",
      "Relatórios de vendas",
      "SEO para produtos",
      "Integração com correios",
    ],
    note: "Taxas de gateway não incluídas",
  },
]

const additionalServices = [
  {
    name: "Página Extra",
    description: "Criação de página adicional além do pacote contratado (ex: Blog, Portfólio, FAQ).",
    price: "R$ 250 – R$ 500",
    unit: "por página",
  },
  {
    name: "SEO Avançado",
    description: "Pesquisa de palavras-chave, estruturação técnica, meta tags, e relatório de performance mensal.",
    price: "A partir de R$ 600",
    unit: "por mês",
  },
  {
    name: "Integração com APIs",
    description: "Integração com WhatsApp, CRM, plataforma de agendamento, gateways de pagamento, etc.",
    price: "A partir de R$ 300",
    note: "Orçamento sob consulta",
  },
]

const continuousServices = [
  {
    name: "Manutenção Mensal",
    description: "Atualizações de conteúdo (até 4h/mês), backup, monitoramento de segurança e suporte técnico.",
    price: "R$ 200 – R$ 600",
    unit: "por mês",
  },
  {
    name: "Suporte Avulso",
    description: "Ajustes e correções fora do plano de manutenção. Cobrado em blocos de 1 hora.",
    price: "R$ 120 – R$ 250",
    unit: "por hora",
  },
  {
    name: "Gestão de Hospedagem",
    description: "Configuração e administração de hospedagem, e-mail profissional e domínio.",
    price: "R$ 50 – R$ 100",
    unit: "por mês",
    note: "Taxa de gestão (hospedagem e domínio cobrados à parte)",
  },
]

export function PricingSection() {
  return (
    <section className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-neutral-900 mb-4">Investimento</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Soluções personalizadas para cada necessidade, com transparência total nos valores e escopo de trabalho.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mb-20">
            <h3 className="text-2xl font-medium text-neutral-900 mb-8 text-center">Pacotes de Desenvolvimento</h3>

            <div className="grid gap-8 md:grid-cols-3">
              {developmentPackages.map((pkg, index) => (
                <div
                  key={index}
                  className={`relative bg-white rounded-2xl p-8 shadow-sm border-2 transition-all duration-300 hover:shadow-lg flex flex-col ${
                    pkg.popular
                      ? "border-neutral-900 ring-4 ring-neutral-900/5"
                      : "border-neutral-200 hover:border-neutral-300"
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-neutral-900 text-white px-4 py-1 rounded-full text-sm font-medium">
                        Mais Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-8">
                    <h4 className="text-xl font-semibold text-neutral-900 mb-2">{pkg.name}</h4>
                    <p className="text-neutral-600 text-sm mb-4">{pkg.description}</p>
                    <div className="mb-2">
                      <span className="text-3xl font-bold text-neutral-900">A partir de {pkg.price}</span>
                    </div>
                    <p className="text-sm text-neutral-500">{pkg.priceRange}</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-neutral-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    {pkg.note && (
                      <p className="text-xs text-neutral-500 italic mb-6 p-3 bg-neutral-50 rounded-lg">{pkg.note}</p>
                    )}

                    <button
                      className={`w-full py-3 px-6 rounded-full font-medium transition-colors duration-300 ${
                        pkg.popular
                          ? "bg-neutral-900 text-white hover:bg-neutral-800"
                          : "bg-neutral-100 text-neutral-900 hover:bg-neutral-200"
                      }`}
                    >
                      Solicitar Orçamento
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-8">
          <Reveal delay={0.2}>
            <div className="h-full">
              <h3 className="text-2xl font-light text-neutral-900 mb-6">
                Serviços <span className="italic">Adicionais</span>
              </h3>
              <div className="space-y-4">
                {additionalServices.map((service, serviceIndex) => (
                  <div
                    key={serviceIndex}
                    className="group p-6 rounded-2xl hover:bg-neutral-100 transition-colors duration-300 opacity-100 bg-card border-solid border"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="text-lg font-medium text-neutral-900 mb-1">{service.name}</h4>
                        <p className="text-sm text-neutral-600 leading-relaxed">{service.description}</p>
                        {service.note && (
                          <p className="text-xs text-neutral-500 mt-2">{service.note}</p>
                        )}
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-lg font-semibold text-neutral-900">{service.price}</span>
                        {service.unit && (
                          <p className="text-xs text-neutral-500">{service.unit}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="h-full">
              <h3 className="text-2xl font-light text-neutral-900 mb-6">
                Serviços <span className="italic">Contínuos</span>
              </h3>
              <div className="space-y-4">
                {continuousServices.map((service, serviceIndex) => (
                  <div
                    key={serviceIndex}
                    className="group p-6 rounded-2xl hover:bg-neutral-100 transition-colors duration-300 bg-card border-solid border"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="text-lg font-medium text-neutral-900 mb-1">{service.name}</h4>
                        <p className="text-sm text-neutral-600 leading-relaxed">{service.description}</p>
                        {service.note && (
                          <p className="text-xs text-neutral-500 mt-2">{service.note}</p>
                        )}
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-lg font-semibold text-neutral-900">{service.price}</span>
                        {service.unit && (
                          <p className="text-xs text-neutral-500">{service.unit}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.4}>
          <div className="text-center mt-16 p-8 bg-white rounded-2xl border border-neutral-200">
            <h3 className="text-xl font-medium text-neutral-900 mb-4">Precisa de algo personalizado?</h3>
            <p className="text-neutral-600 mb-6">
              Cada projeto é único. Entre em contato para um orçamento personalizado baseado nas suas necessidades
              específicas.
            </p>
            <button className="inline-flex items-center px-8 py-3 bg-neutral-900 text-white rounded-full hover:bg-neutral-800 transition-colors duration-300">
              Solicitar Orçamento
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
