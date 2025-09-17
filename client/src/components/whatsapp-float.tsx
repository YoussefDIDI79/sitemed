import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WhatsAppFloat() {
  const handleWhatsAppClick = () => {
    const message = "Hello! I would like to schedule an appointment with Dr. Didi.";
    const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER || "1234567890";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="whatsapp-float">
      <Button
        onClick={handleWhatsAppClick}
        className="w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full shadow-lg"
        data-testid="button-whatsapp-float"
      >
        <MessageCircle className="w-8 h-8 text-white" />
      </Button>
    </div>
  );
}
