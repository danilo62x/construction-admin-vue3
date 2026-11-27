<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Despesas</h1>
        <p class="mt-1 text-sm text-muted">
          Controle de custos e desembolsos por obra e categoria.
        </p>
      </div>
      <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
        <IconBase name="plus" :size="16" /> Registrar despesa
      </button>
    </div>

    <CardComponent title="Lançamentos de despesas" subtitle="Filtre por status ou categoria" icon="wallet">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar despesa..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos</option>
            <option value="Pago">Pago</option>
            <option value="Pendente">Pendente</option>
            <option value="Atrasado">Atrasado</option>
          </select>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'despesa selecionada' : 'despesas selecionadas' }}
          — Total: R$ {{ totalSelected }}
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
              <th class="py-3 pr-4 font-medium">#</th>
              <th class="py-3 pr-4 font-medium">Descrição</th>
              <th class="py-3 pr-4 font-medium">Obra</th>
              <th class="py-3 pr-4 font-medium">Categoria</th>
              <th class="py-3 pr-4 font-medium">Fornecedor</th>
              <th class="py-3 pr-4 font-medium">Valor</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Vencimento</th>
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
              <td class="py-3 pr-4 font-mono text-xs text-muted">#{{ row.id.padStart(4, '0') }}</td>
              <td class="py-3 pr-4 font-medium text-heading">{{ row.descricao }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.obra }}</td>
              <td class="py-3 pr-4">{{ row.categoria }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.fornecedor }}</td>
              <td class="py-3 pr-4 font-semibold text-heading">R$ {{ row.valor }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusClass(row.status)]">
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.vencimento }}</td>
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
              <td colspan="10" class="py-8 text-center text-sm text-muted">
                Nenhuma despesa encontrada.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} despesas</span>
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
onMounted(() => ui.setPageTitle('Despesas'))

const rows = [
  { id: '1', descricao: 'Fornecimento de aço CA-50', obra: 'Residencial Vila Nova', categoria: 'Material', fornecedor: 'Siderúrgica BH', valor: '38.400,00', status: 'Pago', vencimento: '10/06/2026' },
  { id: '2', descricao: 'Aluguel de andaime', obra: 'Edifício Comercial Centro', categoria: 'Equipamento', fornecedor: 'Scaffolding Brasil', valor: '6.200,00', status: 'Pendente', vencimento: '15/07/2026' },
  { id: '3', descricao: 'Cimento CP-II (200 sacos)', obra: 'Condomínio Lago Azul', categoria: 'Material', fornecedor: 'Distribuidora LM', valor: '4.800,00', status: 'Pago', vencimento: '05/06/2026' },
  { id: '4', descricao: 'Mão de obra elétrica', obra: 'Edifício Comercial Centro', categoria: 'Serviço', fornecedor: 'Eletro Total ME', valor: '12.500,00', status: 'Pendente', vencimento: '20/07/2026' },
  { id: '5', descricao: 'Brita e areia fina', obra: 'Pavimentação Av. das Flores', categoria: 'Material', fornecedor: 'Mineradora Norte', valor: '9.100,00', status: 'Atrasado', vencimento: '01/06/2026' },
  { id: '6', descricao: 'Projeto estrutural revisado', obra: 'Torre Panorâmica', categoria: 'Serviço', fornecedor: 'Studio Engenharia', valor: '22.000,00', status: 'Pago', vencimento: '30/05/2026' },
  { id: '7', descricao: 'Locação de grua móvel', obra: 'Galpão Industrial Alfa', categoria: 'Equipamento', fornecedor: 'MaqAlug SP', valor: '18.750,00', status: 'Pendente', vencimento: '25/07/2026' },
  { id: '8', descricao: 'Telhas metálicas (500 m²)', obra: 'Galpão Industrial Alfa', categoria: 'Material', fornecedor: 'CoberturaMax', valor: '31.600,00', status: 'Atrasado', vencimento: '10/06/2026' },
]

const search = ref('')
const statusFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.descricao.toLowerCase().includes(search.value.toLowerCase())) return false
    if (statusFilter.value && r.status !== statusFilter.value) return false
    return true
  })
)

const allSelected = computed(
  () => filteredRows.value.length > 0 && filteredRows.value.every((r) => selected.value.includes(r.id))
)

const totalSelected = computed(() => {
  return rows
    .filter((r) => selected.value.includes(r.id))
    .reduce((sum, r) => sum + parseFloat(r.valor.replace(/\./g, '').replace(',', '.')), 0)
    .toLocaleString('pt-BR', { minimumFractionDigits: 2 })
})

function toggleAll() {
  if (allSelected.value) selected.value = []
  else selected.value = filteredRows.value.map((r) => r.id)
}

function statusClass(status: string) {
  if (status === 'Pago') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Pendente') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
