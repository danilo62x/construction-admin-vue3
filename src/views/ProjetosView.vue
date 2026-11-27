<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Projetos</h1>
        <p class="mt-1 text-sm text-muted">
          Gerencie todas as obras e acompanhe o andamento em tempo real.
        </p>
      </div>
      <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
        <IconBase name="plus" :size="16" /> Nova obra
      </button>
    </div>

    <CardComponent title="Obras cadastradas" subtitle="Filtre por status ou busque pelo nome da obra" icon="building">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar obra..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos</option>
            <option value="Em Andamento">Em Andamento</option>
            <option value="Planejada">Planejada</option>
            <option value="Atrasada">Atrasada</option>
            <option value="Concluída">Concluída</option>
            <option value="Suspensa">Suspensa</option>
          </select>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'obra selecionada' : 'obras selecionadas' }}
        </span>
        <div class="flex gap-2">
          <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
          <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Excluir</button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="w-12 py-3">
                <input
                  type="checkbox"
                  :checked="allSelected"
                  class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                  @change="toggleAll"
                />
              </th>
              <th class="py-3 pr-4 font-medium">Obra</th>
              <th class="py-3 pr-4 font-medium">Localização</th>
              <th class="py-3 pr-4 font-medium">Responsável</th>
              <th class="py-3 pr-4 font-medium">Orçamento</th>
              <th class="py-3 pr-4 font-medium">Progresso</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Prazo</th>
              <th class="py-3 pr-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in filteredRows" :key="row.id" class="text-body">
              <td class="py-3">
                <input
                  type="checkbox"
                  v-model="selected"
                  :value="row.id"
                  class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                />
              </td>
              <td class="py-3 pr-4">
                <div class="flex items-center gap-3">
                  <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-xs font-bold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    {{ row.initials }}
                  </span>
                  <span class="font-medium text-heading">{{ row.nome }}</span>
                </div>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.local }}</td>
              <td class="py-3 pr-4">{{ row.responsavel }}</td>
              <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.orcamento }}</td>
              <td class="py-3 pr-4">
                <div class="flex items-center gap-2">
                  <div class="h-2 w-20 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                    <div class="h-2 bg-brand-500 rounded-full" :style="{ width: row.progresso + '%' }" />
                  </div>
                  <span class="text-xs text-muted">{{ row.progresso }}%</span>
                </div>
              </td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusClass(row.status)]">
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.prazo }}</td>
              <td class="py-3 pr-4">
                <div class="flex items-center justify-end gap-1">
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="eye" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="edit" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15">
                    <IconBase name="trash" :size="16" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="9" class="py-8 text-center text-sm text-muted">
                Nenhuma obra encontrada.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} obras</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
          </div>
        </div>
      </template>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()
onMounted(() => ui.setPageTitle('Projetos'))

const rows = [
  { id: '1', initials: 'RV', nome: 'Residencial Vila Nova', local: 'São Paulo, SP', responsavel: 'Carlos Menezes', orcamento: '480.000', progresso: 64, status: 'Em Andamento', prazo: '30/09/2026' },
  { id: '2', initials: 'GA', nome: 'Galpão Industrial Alfa', local: 'Guarulhos, SP', responsavel: 'Fernanda Lopes', orcamento: '1.240.000', progresso: 12, status: 'Planejada', prazo: '15/12/2026' },
  { id: '3', initials: 'EC', nome: 'Edifício Comercial Centro', local: 'Rio de Janeiro, RJ', responsavel: 'Roberto Alves', orcamento: '3.200.000', progresso: 38, status: 'Em Andamento', prazo: '28/02/2027' },
  { id: '4', initials: 'PA', nome: 'Pavimentação Av. das Flores', local: 'Campinas, SP', responsavel: 'Juliana Ramos', orcamento: '320.000', progresso: 82, status: 'Atrasada', prazo: '10/06/2026' },
  { id: '5', initials: 'RC', nome: 'Reforma Colégio Municipal', local: 'Santos, SP', responsavel: 'Diego Souza', orcamento: '195.000', progresso: 100, status: 'Concluída', prazo: '25/05/2026' },
  { id: '6', initials: 'TP', nome: 'Torre Panorâmica', local: 'Curitiba, PR', responsavel: 'Amanda Ferreira', orcamento: '8.500.000', progresso: 5, status: 'Planejada', prazo: '30/06/2028' },
  { id: '7', initials: 'PH', nome: 'Ponte Hídrica Leste', local: 'Manaus, AM', responsavel: 'Marcos Vieira', orcamento: '2.100.000', progresso: 49, status: 'Suspensa', prazo: '20/11/2026' },
  { id: '8', initials: 'CL', nome: 'Condomínio Lago Azul', local: 'Florianópolis, SC', responsavel: 'Patrícia Nunes', orcamento: '1.780.000', progresso: 71, status: 'Em Andamento', prazo: '15/01/2027' },
]

const search = ref('')
const statusFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.nome.toLowerCase().includes(search.value.toLowerCase())) return false
    if (statusFilter.value && r.status !== statusFilter.value) return false
    return true
  })
)

const allSelected = computed(
  () => filteredRows.value.length > 0 && filteredRows.value.every((r) => selected.value.includes(r.id))
)

function toggleAll() {
  if (allSelected.value) selected.value = []
  else selected.value = filteredRows.value.map((r) => r.id)
}

function statusClass(status: string) {
  if (status === 'Em Andamento') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Planejada') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Atrasada') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  if (status === 'Concluída') return 'bg-gray-100 text-gray-600 dark:bg-gray-500/15 dark:text-gray-400'
  return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
}
</script>
