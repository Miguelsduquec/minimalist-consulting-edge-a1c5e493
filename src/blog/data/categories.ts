import type { BlogCategory } from '@/blog/types';

export const blogCategories: BlogCategory[] = [
  {
    slug: 'automacao',
    name: 'Automação',
    description: 'Artigos sobre melhoria operacional, fluxos e automação de processos.',
  },
  {
    slug: 'dynamics-365',
    name: 'Dynamics 365',
    description: 'Conteúdo focado em implementação, adoção e operação de Dynamics 365.',
  },
  {
    slug: 'power-automate',
    name: 'Power Automate',
    description: 'Guias práticos sobre automação com Power Automate em contexto empresarial.',
  },
  {
    slug: 'power-platform',
    name: 'Power Platform',
    description: 'Artigos sobre apps, fluxos, dados e governança na Power Platform.',
  },
  {
    slug: 'rpa',
    name: 'RPA',
    description: 'Recursos para automatizar tarefas repetitivas e backoffice com RPA.',
  },
];
