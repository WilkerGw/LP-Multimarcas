import { Instagram, Facebook, Youtube, Phone, MapPin, Mail, Clock } from "lucide-react";

const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Phone, href: "#", label: "WhatsApp" },
];

const menuLinks = [
    { label: "Comprar", href: "#destaques" },
    { label: "Vender", href: "#contato" },
    { label: "Financiar", href: "#contato" },
    { label: "Sobre nós", href: "#qualidade" },
    { label: "Blog", href: "#" },
    { label: "Contato", href: "#contato" },
];

const servicoLinks = [
    { label: "Avaliação Gratuita", href: "#servicos" },
    { label: "Consórcio", href: "#servicos" },
    { label: "Saga Pneus", href: "#servicos" },
    { label: "Seguros", href: "#servicos" },
];

const contactInfo = [
    { icon: MapPin, text: "Av. Paulista, 1000 – São Paulo, SP" },
    { icon: Phone, text: "(11) 9 9999-9999" },
    { icon: Mail, text: "contato@seminovos.com.br" },
    { icon: Clock, text: "Seg–Sáb: 8h às 18h" },
];

export default function Footer() {
    return (
        <footer className="bg-surface relative overflow-hidden">
            {/* Gold gradient top border */}
            <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
                    {/* Col 1 - Logo + Social */}
                    <div>
                        <a href="#" className="font-display text-2xl font-bold tracking-tight inline-block">
                            <span className="text-text-primary">SN</span>
                            <span className="gold-gradient-text">•</span>
                            <span className="text-text-primary">M</span>
                        </a>
                        <p className="text-text-muted text-sm mt-3 leading-relaxed">
                            Qualidade e confiança em cada quilômetro.
                        </p>
                        <div className="flex gap-3 mt-5">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-text-muted hover:text-gold hover:bg-gold/10 hover:border-gold/20 hover:shadow-[0_0_15px_rgba(200,169,110,0.15)] transition-all duration-300"
                                    aria-label={social.label}
                                >
                                    <social.icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Col 2 - Menu */}
                    <div>
                        <h4 className="font-sans font-semibold text-text-primary text-sm mb-4">Menu</h4>
                        <ul className="space-y-2.5">
                            {menuLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-text-muted hover:text-gold transition-colors duration-200 inline-flex items-center gap-1.5 group"
                                    >
                                        <span className="w-0 h-px bg-gold group-hover:w-3 transition-all duration-300" />
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3 - Services */}
                    <div>
                        <h4 className="font-sans font-semibold text-text-primary text-sm mb-4">Nossos Serviços</h4>
                        <ul className="space-y-2.5">
                            {servicoLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-text-muted hover:text-gold transition-colors duration-200 inline-flex items-center gap-1.5 group"
                                    >
                                        <span className="w-0 h-px bg-gold group-hover:w-3 transition-all duration-300" />
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 4 - Contact (SVG icons instead of emojis) */}
                    <div>
                        <h4 className="font-sans font-semibold text-text-primary text-sm mb-4">Contato</h4>
                        <div className="space-y-3">
                            {contactInfo.map((item) => (
                                <p key={item.text} className="flex items-start gap-2.5 text-sm text-text-muted">
                                    <item.icon size={16} className="text-gold/70 mt-0.5 flex-shrink-0" />
                                    {item.text}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Gold separator */}
            <div className="h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

            {/* Bottom Bar */}
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
                <p className="text-xs text-text-muted">
                    © 2025 Semi-Novos Multimarca. Todos os direitos reservados.
                </p>
                <div className="flex gap-4">
                    <a href="#" className="text-xs text-text-muted hover:text-gold transition-colors duration-200">
                        Política de Privacidade
                    </a>
                    <a href="#" className="text-xs text-text-muted hover:text-gold transition-colors duration-200">
                        Termos de Uso
                    </a>
                </div>
            </div>
        </footer>
    );
}
