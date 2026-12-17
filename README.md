# Lavanderia Aju — Site Institucional (One-Page)

Site institucional *one-page* desenvolvido para a **Lavanderia Aju** (Ed. Manhattan, Aracaju - SE), focado em apresentação de serviços, consulta de horário de funcionamento em tempo real e agendamento rápido via WhatsApp.

## Funcionalidades

- **Status em tempo real:** indicador dinâmico ("Aberto agora" / "Fechado no momento") calculado no fuso horário de Aracaju (`America/Maceio`), com atualização automática a cada minuto e destaque do dia atual na tabela de horários.
- **Agendamento via WhatsApp:** formulário com validação de campos obrigatórios, quantidade mínima de peças e datas passadas, bloqueando domingos e restringindo sábados apenas ao turno da manhã (8h às 12h). Ao enviar, abre o WhatsApp com a mensagem formatada.
- **Design responsivo:** abordagem *mobile-first* adaptada para celulares, tablets e desktops.
- **Acessibilidade e SEO:** HTML5 semântico, contraste ajustado nos botões, foco visível para navegação via teclado (`:focus-visible`), suporte a redução de movimento (`prefers-reduced-motion`), favicon e meta tags Open Graph para pré-visualização em links.

## Tecnologias Utilizadas

- **HTML5** semântico
- **CSS3** (variáveis CSS, Flexbox, CSS Grid e Media Queries)
- **JavaScript** puro (ES6+, `Intl.DateTimeFormat`)
- **Bootstrap 5** & **Bootstrap Icons** (via CDN)
- **Google Fonts** (*Outfit* e *DM Sans*)

## Estrutura de Pastas

```text
├── index.html          # Estrutura principal da página
├── css/
│   └── style.css       # Estilos personalizados e identidade visual
├── js/
│   └── script.js       # Lógica de horários e validação do formulário
└── img/
    └── logo.png        # Logotipo da Lavanderia Aju