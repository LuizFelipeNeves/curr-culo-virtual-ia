import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
}

export interface Project {
  id: string;
  name: string;
  url: string;
  description: string;
  highlights: string[];
  stack: string;
}

export interface ResumeData {
  personalInfo: {
    name: string;
    title: string;
    location: string;
    email: string;
    linkedin: string;
    github: string;
  };
  summary: string;
  skills: {
    category: string;
    items: string[];
  }[];
  experience: Experience[];
  projects: Project[];
}

const defaultResumeData: ResumeData = {
  personalInfo: {
    name: "Luiz Felipe Neves",
    title: "Desenvolvedor Full Stack Sênior | Node.js & React.js",
    location: "Lorena – SP",
    email: "androidfelipe23@gmail.com",
    linkedin: "https://linkedin.com/in/luizfelipeneves0",
    github: "https://github.com/LuizFelipeNeves"
  },
  summary: "Desenvolvedor Full Stack Sênior com mais de 5 anos de experiência na construção de aplicações web escaláveis, APIs de alta performance e soluções orientadas a automação. Atua de ponta a ponta no ciclo de desenvolvimento, incluindo definição arquitetural, modelagem de dados, implementação, observabilidade e otimização de performance.\n\nExperiência sólida na integração de Inteligência Artificial aplicada a automação, processamento de linguagem natural, OCR, análise de dados e construção de assistentes virtuais com memória contextual. Forte atuação em arquitetura de sistemas modernos, microsserviços, mensageria e aplicações orientadas a eventos.\n\nPerfil técnico com foco em escalabilidade, performance e governança arquitetural.",
  skills: [
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "Nest.js", "Koa.js", "APIs REST, SOAP, GraphQL", "Arquiteturas Serverless", "Mensageria (RabbitMQ, SQS, Pub/Sub)", "MySQL, PostgreSQL, MongoDB, Redis", "Modelagem relacional e NoSQL"]
    },
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "Redux", "Tailwind CSS, Styled Components", "AngularJS", "HTML5, CSS3"]
    },
    {
      category: "Inteligência Artificial e Automação",
      items: ["Integração com LLMs (OpenAI, Claude, Gemini, DeepSeek)", "Geração de imagens com IA", "OCR (Tesseract)", "Chatbots com memória contextual", "Automação de fluxos"]
    },
    {
      category: "DevOps e Observabilidade",
      items: ["Docker, Git", "CI/CD (GitHub Actions, Vercel, AWS)", "Sentry, Elastic, Kibana, CloudWatch", "Jest", "Design Patterns", "Inglês técnico"]
    }
  ],
  experience: [
    {
      id: "exp-1",
      company: "Thomson Reuters Brasil",
      role: "Software Development Engineer",
      period: "mar/2021 – ago/2025",
      location: "São Paulo – SP",
      description: [
        "Desenvolvimento e manutenção de APIs em Node.js integradas a serviços internos e externos.",
        "Construção de aplicações web com React.js e AngularJS.",
        "Criação de componentes reutilizáveis e padronização arquitetural.",
        "Evolução de sistemas legados com foco em estabilidade.",
        "Monitoramento com Sentry, Elastic, Kibana e AWS CloudWatch.",
        "Redução de latência em APIs críticas em até 25%."
      ]
    }
  ],
  projects: [
    {
      id: "proj-1",
      name: "MotoBR",
      url: "https://motobr.vercel.app",
      description: "Plataforma digital para compra e venda de veículos com arquitetura fullstack moderna.",
      highlights: [
        "Cadastro e gerenciamento de anúncios",
        "Autenticação de usuários",
        "Painel administrativo",
        "Estrutura preparada para escalabilidade e integrações futuras"
      ],
      stack: "Node.js, Next.js, MongoDB, Tailwind"
    },
    {
      id: "proj-2",
      name: "OnlyChat",
      url: "https://www.onlychat.com.br",
      description: "Plataforma de comunicação com foco em automação inteligente e integração com IA.",
      highlights: [
        "Chat com IA",
        "Estrutura para fluxos automatizados",
        "Arquitetura modular preparada para expansão"
      ],
      stack: "Node.js, Next.js, APIs de IA"
    },
    {
      id: "proj-3",
      name: "Bingo M",
      url: "https://bingo-m.vercel.app",
      description: "Aplicação web de bingo desenvolvida integralmente por mim utilizando Go (backend) e React (frontend), com foco em performance, concorrência e lógica determinística de jogo.",
      highlights: [
        "Backend em Go com controle de sorteio e geração de cartelas",
        "Modelagem de regras de jogo e validação de resultados",
        "Estrutura preparada para sessões simultâneas",
        "Frontend em React com gerenciamento de estado em tempo real",
        "Arquitetura pensada para evolução para multiplayer com sincronização via WebSocket"
      ],
      stack: "Go, React"
    },
    {
      id: "proj-4",
      name: "g10-sync",
      url: "https://github.com/LuizFelipeNeves/g10-sync",
      description: "Extensão desenvolvida com foco em sincronização e automação de dados financeiros, construída a partir de engenharia reversa das plataformas Genial Investimentos e Investidor10.",
      highlights: [
        "Análise e interceptação de requisições",
        "Reconstrução de fluxos de dados a partir do comportamento das aplicações",
        "Normalização e sincronização de informações",
        "Estrutura modular para integração entre sistemas"
      ],
      stack: "JavaScript, APIs"
    },
    {
      id: "proj-5",
      name: "Escola Racing",
      url: "https://escola-racing.vercel.app",
      description: "Plataforma de gestão de cursos e reservas.",
      highlights: [
        "Checkout com múltiplos meios de pagamento",
        "Gestão administrativa",
        "Upload otimizado de imagens"
      ],
      stack: ""
    },
    {
      id: "proj-6",
      name: "Pirata Food",
      url: "https://piratafood.vercel.app",
      description: "Aplicação web para pedidos online.",
      highlights: [
        "Cardápio digital",
        "Carrinho e checkout",
        "Gestão de pedidos"
      ],
      stack: ""
    },
    {
      id: "proj-7",
      name: "Ticket Digital",
      url: "https://ticket-digital.vercel.app",
      description: "Sistema de compra e validação digital de ingressos (em evolução).",
      highlights: [
        "Interface responsiva",
        "Estrutura para validação via QR Code"
      ],
      stack: ""
    }
  ]
};

interface ResumeStore {
  data: ResumeData;
  updatePersonalInfo: (info: Partial<ResumeData['personalInfo']>) => void;
  updateSummary: (summary: string) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  addExperience: () => void;
  deleteExperience: (id: string) => void;
  moveExperience: (id: string, direction: 'up' | 'down') => void;
  updateProject: (id: string, proj: Partial<Project>) => void;
  addProject: () => void;
  deleteProject: (id: string) => void;
  moveProject: (id: string, direction: 'up' | 'down') => void;
  updateData: (data: ResumeData) => void;
  resetToDefault: () => void;
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      data: defaultResumeData,
      updatePersonalInfo: (info) =>
        set((state) => ({
          data: {
            ...state.data,
            personalInfo: { ...state.data.personalInfo, ...info },
          },
        })),
      updateSummary: (summary) =>
        set((state) => ({
          data: { ...state.data, summary },
        })),
      updateExperience: (id, exp) =>
        set((state) => ({
          data: {
            ...state.data,
            experience: state.data.experience.map((e) =>
              e.id === id ? { ...e, ...exp } : e
            ),
          },
        })),
      addExperience: () =>
        set((state) => {
          const newId = `exp-${Date.now()}`;
          const newExp: Experience = {
            id: newId,
            company: '',
            role: '',
            period: '',
            location: '',
            description: [],
          };
          return { data: { ...state.data, experience: [...state.data.experience, newExp] } };
        }),
      deleteExperience: (id) =>
        set((state) => ({
          data: { ...state.data, experience: state.data.experience.filter((e) => e.id !== id) },
        })),
      moveExperience: (id, direction) =>
        set((state) => {
          const experience = [...state.data.experience];
          const index = experience.findIndex((e) => e.id === id);
          if (index === -1) return state;

          const newIndex = direction === 'up' ? index - 1 : index + 1;
          if (newIndex < 0 || newIndex >= experience.length) return state;

          [experience[index], experience[newIndex]] = [experience[newIndex], experience[index]];
          return { data: { ...state.data, experience } };
        }),
      updateProject: (id, proj) =>
        set((state) => ({
          data: {
            ...state.data,
            projects: state.data.projects.map((p) =>
              p.id === id ? { ...p, ...proj } : p
            ),
          },
        })),
      addProject: () =>
        set((state) => {
          const newId = `proj-${Date.now()}`;
          const newProj: Project = {
            id: newId,
            name: '',
            url: '',
            description: '',
            highlights: [],
            stack: '',
          };
          return { data: { ...state.data, projects: [...state.data.projects, newProj] } };
        }),
      deleteProject: (id) =>
        set((state) => ({
          data: { ...state.data, projects: state.data.projects.filter((p) => p.id !== id) },
        })),
      moveProject: (id, direction) =>
        set((state) => {
          const projects = [...state.data.projects];
          const index = projects.findIndex((p) => p.id === id);
          if (index === -1) return state;

          const newIndex = direction === 'up' ? index - 1 : index + 1;
          if (newIndex < 0 || newIndex >= projects.length) return state;

          [projects[index], projects[newIndex]] = [projects[newIndex], projects[index]];
          return { data: { ...state.data, projects } };
        }),
      updateData: (data) => set({ data }),
      resetToDefault: () => set({ data: defaultResumeData }),
    }),
    {
      name: 'resume-storage',
    }
  )
);
