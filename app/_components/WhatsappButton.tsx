import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";

function WhatsappButton() {
  return (
    <a
      href="#"
      className="bg-green-500 px-4 py-2 rounded-md font-semibold flex items-center justify-center w-fit gap-1 text-white"
      data-aos="flip-left"
    >
      <WhatsappLogoIcon size={20} />
      Contato via WhatsApp
    </a>
  );
}

export default WhatsappButton;
