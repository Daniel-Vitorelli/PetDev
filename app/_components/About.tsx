import Image from "next/image";
import about1Img from "../../public/about-1.png";
import about2Img from "../../public/about-2.png";
import { Check, MapPin } from "lucide-react";
import WhatsappButton from "./WhatsappButton";

function About() {
  return (
    <section className="bg-[#FDF6ec] py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ">
          <div className="relative">
            <div className="relative w-full h-[400px] rounded-3xl overflow-hidden">
              <Image
                src={about1Img}
                alt="Foto do cachorro e gato"
                quality={100}
                priority
                fill
                className="object-cover hover:scale-110 duration-300"
              />
            </div>

            <div className="absolute w-40 h-40 right-4 -bottom-8 border-4 overflow-hidden rounded-lg border-white">
              <Image
                src={about2Img}
                alt="Foto do gato"
                quality={100}
                priority
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 mt-10">
            <h2 className="text-4xl font-bold" data-aos="fade-up">Sobre</h2>
            <p data-aos="fade-up" data-aos-delay="200">
              Bem-vindo ao nosso petshop! Aqui você encontra tudo o que seu pet
              precisa para viver com mais saúde, conforto e felicidade.
              Oferecemos produtos de qualidade, atendimento especializado e
              muito carinho por cães, gatos e outros animais. Porque seu melhor
              amigo merece o melhor cuidado.
            </p>

            <ul className="space-y-4" data-aos="fade-up" data-aos-delay="400">
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Aberto desde 2006
              </li>

              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Equipe com mais de 10 veterinários
              </li>

              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Qualidade é nossa prioridade
              </li>
            </ul>

            <div className="flex gap-2">
              <WhatsappButton />

              <a
                href="#"
                className="px-4 py-2 rounded-md font-semibold flex items-center justify-center w-fit gap-1 "
                data-aos="flip-right"
              >
                <MapPin size={20} />
                Endereço da Loja
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
