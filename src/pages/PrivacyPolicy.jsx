import { useEffect } from "react";
import { config, getWhatsAppUrl } from "../lib/config";

const sections = [
  {
    title: "1. Coleta e Uso de Informações",
    paragraphs: [
      "Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço, como a integração de canais de comunicação. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento, em total conformidade com a Lei Geral de Proteção de Dados (LGPD).",
      "Também informamos claramente por que estamos coletando esses dados e como eles serão usados no escopo das nossas ferramentas de automação e atendimento.",
    ],
  },
  {
    title: "2. Integração com a API do WhatsApp (Serviços da Meta)",
    paragraphs: [
      "Nossa plataforma utiliza oficialmente a API de Nuvem do WhatsApp (WhatsApp Cloud API), de propriedade da Meta Platforms, Inc. Ao utilizar nossos serviços integrados ao WhatsApp, você está ciente e concorda que:",
    ],
    list: [
      {
        label: "Dados Processados",
        text: "Coletamos e processamos o número de telefone, o nome de perfil fornecido pelo usuário e o conteúdo das mensagens trocadas nos fluxos de atendimento automatizados ou manuais para viabilizar o funcionamento da ferramenta.",
      },
      {
        label: "Finalidade",
        text: "O tratamento desses dados ocorre estritamente para o gerenciamento de contatos, envio de mensagens de suporte, respostas automatizadas e envio de modelos de mensagens (templates) aprovados pela Meta.",
      },
      {
        label: "Segurança na API",
        text: "Todas as informações trafegadas seguem os padrões de criptografia e conformidade técnica exigidos pela Meta Developers para garantir a integridade das comunicações.",
      },
    ],
  },
  {
    title: "3. Retenção e Segurança dos Dados",
    paragraphs: [
      "Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado ou cumprir obrigações legais. Quando armazenamos dados, os protegemos dentro de meios comercialmente aceitáveis e utilizando infraestruturas de nuvem seguras para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.",
    ],
  },
  {
    title: "4. Compartilhamento de Dados com Terceiros",
    paragraphs: [
      "Não compartilhamos informações de identificação pessoal publicamente ou com terceiros não autorizados. Os dados coletados através das integrações de mensagens são estritamente compartilhados com a provedora da infraestrutura (Meta Cloud API) para viabilizar o disparo e recebimento das comunicações, sendo vedada a venda ou cessão desses dados para fins publicitários de terceiros.",
    ],
  },
  {
    title: "5. Links para Sites Externos",
    paragraphs: [
      "O nosso site ou plataforma pode conter links para sites externos que não são operados por nós. Esteja ciente de que não temos controle sobre o conteúdo e práticas desses sites e não podemos aceitar responsabilidade por suas respectivas políticas de privacidade.",
    ],
  },
  {
    title: "6. Direitos do Usuário e Consentimento",
    paragraphs: [
      "Você é livre para recusar a nossa solicitação de informações pessoais ou revogar o consentimento de integração a qualquer momento, entendendo que, nesses casos, não poderemos fornecer os serviços e automações desejados.",
      "O uso continuado de nossa plataforma e ferramentas de mensagens será considerado como aceitação de nossas práticas em torno de privacidade e informações pessoais.",
    ],
  },
  {
    title: "7. Compromisso do Usuário",
    paragraphs: [
      "O usuário se compromete a fazer uso adequado dos conteúdos e da informação que o Maia SaaS oferece e, com caráter enunciativo, mas não limitativo:",
    ],
    items: [
      "Não se envolver em atividades que sejam ilegais ou contrárias à boa-fé e à ordem pública;",
      "Não utilizar os serviços de disparo de mensagens do WhatsApp para a prática de Spam, fraudes, envio de conteúdos abusivos, preconceituosos, ilegais ou que violem as Políticas Comerciais e de Negócios do WhatsApp/Meta;",
      "Não causar danos aos sistemas físicos (hardwares) e lógicos (softwares) do Maia SaaS, de seus fornecedores ou terceiros, para introduzir ou disseminar vírus informáticos ou quaisquer outros sistemas de hardware ou software que sejam capazes de causar danos.",
    ],
  },
  {
    title: "8. Contato e Esclarecimentos",
    paragraphs: [
      "Se você tiver alguma dúvida sobre como lidamos com os dados do usuário, informações pessoais ou sobre o funcionamento da integração com a API do WhatsApp, entre em contato conosco através dos nossos canais oficiais de suporte.",
    ],
  },
];

export default function PrivacyPolicy() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `Política de Privacidade | ${config.fullName}`;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <article className="border-t border-graphite-border bg-graphite-light pt-24 pb-20 sm:pt-28 sm:pb-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <header className="border-b border-graphite-border pb-8">
          <p className="text-sm font-medium text-accent-shine">Documento legal</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Política de Privacidade – Maia SaaS
          </h1>
          <p className="mt-6 text-base leading-relaxed text-text-muted sm:text-lg">
            A sua privacidade é importante para nós. É política do Maia SaaS respeitar a sua
            privacidade em relação a qualquer informação sua que possamos coletar no site Maia
            SaaS, em nossa plataforma, e em outros sites ou sistemas que possuímos e operamos.
          </p>
        </header>

        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold text-white sm:text-2xl">{section.title}</h2>

              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-base leading-relaxed text-text-muted">
                  {paragraph}
                </p>
              ))}

              {section.list && (
                <ul className="mt-4 space-y-4">
                  {section.list.map((item) => (
                    <li
                      key={item.label}
                      className="rounded-xl border border-graphite-border bg-graphite-card p-4 sm:p-5"
                    >
                      <p className="font-semibold text-white">{item.label}</p>
                      <p className="mt-2 text-sm leading-relaxed text-text-muted sm:text-base">
                        {item.text}
                      </p>
                    </li>
                  ))}
                </ul>
              )}

              {section.items && (
                <ol className="mt-4 list-none space-y-3">
                  {section.items.map((item, index) => (
                    <li
                      key={item}
                      className="flex gap-3 text-base leading-relaxed text-text-muted"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="pt-0.5">{item}</span>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}
        </div>

        <footer className="mt-12 rounded-2xl border border-graphite-border bg-graphite-card p-6 sm:p-8">
          <p className="text-sm text-text-muted">
            Esta política é efetiva a partir de{" "}
            <time dateTime="2026-06-24" className="font-medium text-white">
              24 de Junho de 2026
            </time>
            .
          </p>
          <a
            href={getWhatsAppUrl("Olá! Tenho dúvidas sobre a Política de Privacidade do Maia SaaS.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-hover active:scale-95"
          >
            Falar com o suporte
          </a>
        </footer>
      </div>
    </article>
  );
}
