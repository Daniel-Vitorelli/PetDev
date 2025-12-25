"use client";

import { Button } from "@/components/ui/button";
import { WhatsappLogoIcon } from "@phosphor-icons/react";
import useEmblaCarousel from "embla-carousel-react";
import { CarTaxiFront, ChevronLeft, ChevronRight, Clock, Hotel, Scissors, Syringe } from "lucide-react";

const services = [
  {
    title: "Banho & Tosa",
    description:
      "Inclui banho com produtos específicos para o tipo de pelagem e pele do animal, corte de unhas, limpeza das orelhas e tosa personalizada (higiênica ou estilizada).",
    duration: "1h",
    price: "$50",
    icon: <Scissors />,
    linkText:
      "Olá, vi no site sobre Banho e tosa e gostaria de mais informações.",
  },
  {
    title: "Consulta Veterinária",
    description:
      "Oferece atendimento clínico básico ou especializado para cuidar da saúde do animal. Inclui diagnóstico de doenças, aplicação de vacinas obrigatórias.",
    duration: "1h",
    price: "$45",
    icon: <Syringe />,
    linkText:
      "Olá, vi no site sobre Consulta veterinária e gostaria de mais informações.",
  },
  {
    title: "Táxi Pet",
    description:
      "Serviço de transporte para levar e buscar os pets do petshop, clínicas veterinárias ou outros locais. Ideal para tutores que não têm tempo ou transporte adequado para locomover os animais.",
    duration: "2h",
    price: "$80",
    icon: <CarTaxiFront />,
    linkText: "Olá, vi no site sobre Táxi Pet e gostaria de mais informações.",
  },
  {
    title: "Hotel para pets",
    description:
      "Serviço de hospedagem para animais de estimação, ideal para quando os tutores precisam viajar ou se ausentar por alguns dias. Os pets ficam acomodados em espaços seguros, confortáveis.",
    duration: "1h",
    price: "$60",
    icon: <Hotel />,
    linkText:
      "Olá, vi no site sobre Hotel para pets e gostaria de mais informações.",
  },
];

function Services() {

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    dragFree: true,
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 3 },
    },
  });

  function ScrollPrev() {
    emblaApi?.scrollPrev();
  }

  function ScrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12">Serviços</h2>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {services.map((item, index) => (
                <div
                  className="flex-[0_0_100%] min-w-0 lg:flex-[0_0_calc(100%/3)] px-3"
                  key={index}
                >
                  <article className="bg-[#1e293b] text-white rounded-2xl px-6 pt-6 pb-4 space-y-4 h-full flex flex-col select-none">
                    <div className="flex-1 flex items-start justify-between">
                      <div className="flex gap-3">
                        <span className="3xl">{item.icon}</span>
                        <div>
                          <h3 className="font-bold text-xl my-1">{item.title}</h3>
                          <p className="text-gray-400 text-sm">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-700 pt-4 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-sm">
                        <Clock size={16} />
                        <span>{item.duration}</span>
                      </div>

                      <a href="#" className="flex items-center justify-center gap-1 hover:bg-green-500 duration-500 px-4 py-2 rounded-md font-semibold text-white">
                        <WhatsappLogoIcon size={20} />
                        Entrar em contato
                      </a>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <Button size={"icon"} variant={"outline"} onClick={ScrollPrev} className="absolute left-2 -translate-y-1/2 -translate-x-1/2 top-1/2">
            <ChevronLeft size={24} className="text-gray-600" />
          </Button>

          <Button size={"icon"} variant={"outline"} onClick={ScrollNext} className="absolute right-2 -translate-y-1/2 translate-x-1/2 top-1/2">
            <ChevronRight size={24} className="text-gray-600" />
          </Button>

        </div>
      </div>
    </section>
  );
}

export default Services;
