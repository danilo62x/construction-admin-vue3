<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Dashboard</h1>
        <p class="mt-1 text-sm text-muted">
          Visão geral das obras e desempenho operacional.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <select class="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card">
          <option>Últimos 30 dias</option>
          <option>Últimos 7 dias</option>
          <option>Este mês</option>
          <option>Este ano</option>
        </select>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" :size="16" /> Nova obra
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatsCard title="Obras Ativas" value="14" icon="building" accent="brand" trend="up" trend-value="2 novas" />
      <StatsCard title="Tarefas Pendentes" value="47" icon="clipboard" accent="warning" trend="down" trend-value="8,3%" />
      <StatsCard title="Orçamento Executado" value="R$ 2,84 M" icon="wallet" accent="success" trend="up" trend-value="12,4%" />
      <StatsCard title="Clientes Ativos" value="28" icon="briefcase" accent="info" trend="up" trend-value="3,2%" />
    </div>

    <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
      <CardComponent title="Custo mensal por obra" subtitle="Desembolso acumulado no semestre" icon="chart" class="xl:col-span-2">
        <div class="space-y-4">
          <div v-for="row in costChart" :key="row.label" class="flex items-center gap-4">
            <span class="w-12 text-xs font-medium text-muted">{{ row.label }}</span>
            <div class="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                class="bg-brand-500 transition-all"
                :style="{ width: row.value + '%' }"
              />
            </div>
            <span class="w-24 text-right text-sm font-medium text-heading">
              R$ {{ row.amount }}
            </span>
          </div>
        </div>
      </CardComponent>

      <CardComponent title="Obras por status" subtitle="Distribuição atual" icon="building">
        <ul class="space-y-4">
          <li v-for="src in obrasByStatus" :key="src.label" class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span
                class="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold"
                :class="src.bg"
              >
                {{ src.count }}
              </span>
              <div>
                <p class="text-sm font-medium text-heading">{{ src.label }}</p>
                <p class="text-xs text-muted">{{ src.pct }}% do total</p>
              </div>
            </div>
            <span class="text-xs font-semibold" :class="src.deltaClass">
              {{ src.delta }}
            </span>
          </li>
        </ul>
      </CardComponent>
    </div>

    <CardComponent title="Obras recentes" subtitle="Últimas movimentações registradas" icon="building">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="py-3 pr-4 font-medium">Obra</th>
              <th class="py-3 pr-4 font-medium">Responsável</th>
              <th class="py-3 pr-4 font-medium">Orçamento</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Prazo</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in recentObras" :key="row.id" class="text-body">
              <td class="py-3 pr-4">
                <div class="flex items-center gap-3">
                  <span class="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    {{ row.initials }}
                  </span>
                  <span class="text-heading">{{ row.name }}</span>
                </div>
              </td>
              <td class="py-3 pr-4">{{ row.responsavel }}</td>
              <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.orcamento }}</td>
              <td class="py-3 pr-4">
                <span
                  :class="[
                    'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                    statusClass(row.status),
                  ]"
                >
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.prazo }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import StatsCard from '@/components/ui/StatsCard.vue'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()

onMounted(() => ui.setPageTitle('Dashboard'))

const costChart = [
  { label: 'Jan', value: 55, amount: '312.400' },
  { label: 'Fev', value: 72, amount: '418.700' },
  { label: 'Mar', value: 48, amount: '278.900' },
  { label: 'Abr', value: 85, amount: '490.200' },
  { label: 'Mai', value: 91, amount: '528.600' },
  { label: 'Jun', value: 68, amount: '392.100' },
]

const obrasByStatus = [
  { label: 'Em Andamento', count: 8, pct: 57, delta: '+2 esse mês', deltaClass: 'text-success-600', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Planejada', count: 3, pct: 21, delta: 'Estável', deltaClass: 'text-muted', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Atrasada', count: 2, pct: 14, delta: '-1 vs mai', deltaClass: 'text-error-500', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
  { label: 'Concluída', count: 1, pct: 7, delta: '+1 este mês', deltaClass: 'text-muted', bg: 'bg-gray-100 text-gray-600 dark:bg-gray-500/15 dark:text-gray-400' },
]

const recentObras = [
  { id: 1, name: 'Residencial Vila Nova', initials: 'RV', responsavel: 'Carlos Menezes', orcamento: '480.000', status: 'Em Andamento', prazo: '30/09/2026' },
  { id: 2, name: 'Galpão Industrial Alfa', initials: 'GA', responsavel: 'Fernanda Lopes', orcamento: '1.240.000', status: 'Planejada', prazo: '15/12/2026' },
  { id: 3, name: 'Edifício Comercial Centro', initials: 'EC', responsavel: 'Roberto Alves', orcamento: '3.200.000', status: 'Em Andamento', prazo: '28/02/2027' },
  { id: 4, name: 'Pavimentação Av. das Flores', initials: 'PA', responsavel: 'Juliana Ramos', orcamento: '320.000', status: 'Atrasada', prazo: '10/06/2026' },
  { id: 5, name: 'Reforma Colégio Municipal', initials: 'RC', responsavel: 'Diego Souza', orcamento: '195.000', status: 'Concluída', prazo: '25/05/2026' },
]

function statusClass(status: string) {
  if (status === 'Em Andamento') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Planejada') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Atrasada') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  if (status === 'Concluída') return 'bg-gray-100 text-gray-600 dark:bg-gray-500/15 dark:text-gray-400'
  return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
}
</script>
