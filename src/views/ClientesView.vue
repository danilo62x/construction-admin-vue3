<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Clientes</h1>
        <p class="mt-1 text-sm text-muted">
          Construtoras, prefeituras e contratantes cadastrados.
        </p>
      </div>
      <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
        <IconBase name="plus" :size="16" /> Novo cliente
      </button>
    </div>

    <CardComponent title="Base de clientes" subtitle="Filtre por status ou busque pelo nome" icon="briefcase">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar cliente..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos</option>
            <option value="Ativo">Ativo</option>
            <option value="Em Negociação">Em Negociação</option>
            <option value="Inativo">Inativo</option>
          </select>
        </div>
      </template>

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
              <th class="py-3 pr-4 font-medium">Cliente</th>
              <th class="py-3 pr-4 font-medium">Segmento</th>
              <th class="py-3 pr-4 font-medium">Contato</th>
              <th class="py-3 pr-4 font-medium">Obras ativas</th>
              <th class="py-3 pr-4 font-medium">Volume contratado</th>
              <th class="py-3 pr-4 font-medium">Status</th>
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
                  <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-xs font-bold text-brand-700 dark:bg-brand-500/15 dark:text-brand-400">
                    {{ row.initials }}
                  </span>
                  <div>
                    <p class="font-medium text-heading">{{ row.nome }}</p>
                    <p class="text-xs text-muted">{{ row.cnpj }}</p>
                  </div>
                </div>
              </td>
              <td class="py-3 pr-4">{{ row.segmento }}</td>
              <td class="py-3 pr-4">
                <div>
                  <p class="text-heading">{{ row.contato }}</p>
                  <p class="text-xs text-muted">{{ row.email }}</p>
                </div>
              </td>
              <td class="py-3 pr-4 text-center">
                <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700 dark:bg-brand-500/15 dark:text-brand-400">
                  {{ row.obrasAtivas }}
                </span>
              </td>
              <td class="py-3 pr-4 font-semibold text-heading">R$ {{ row.volume }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusClass(row.status)]">
                  {{ row.status }}
                </span>
              </td>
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
              <td colspan="8" class="py-8 text-center text-sm text-muted">
                Nenhum cliente encontrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} clientes</span>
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
onMounted(() => ui.setPageTitle('Clientes'))

const rows = [
  { id: '1', initials: 'CI', nome: 'Construtora Irmãos Sousa', cnpj: '12.345.678/0001-90', segmento: 'Construtora', contato: 'Paulo Sousa', email: 'paulo@cisouza.com.br', obrasAtivas: 3, volume: '4.200.000', status: 'Ativo' },
  { id: '2', initials: 'PM', nome: 'Prefeitura Municipal de Campinas', cnpj: '51.885.242/0001-40', segmento: 'Poder Público', contato: 'Maria Tereza', email: 'm.tereza@campinas.sp.gov.br', obrasAtivas: 2, volume: '1.850.000', status: 'Ativo' },
  { id: '3', initials: 'RE', nome: 'Rede Empreendimentos S.A.', cnpj: '34.567.890/0001-12', segmento: 'Incorporadora', contato: 'Bruno Rêgo', email: 'bruno@redeempreend.com.br', obrasAtivas: 1, volume: '3.200.000', status: 'Ativo' },
  { id: '4', initials: 'LG', nome: 'Logística Geral Transportes', cnpj: '45.678.901/0001-23', segmento: 'Indústria', contato: 'Cláudia Marin', email: 'claudia@lgt.com.br', obrasAtivas: 1, volume: '1.240.000', status: 'Ativo' },
  { id: '5', initials: 'HS', nome: 'Hospital São Lucas Ltda.', cnpj: '56.789.012/0001-34', segmento: 'Saúde', contato: 'Dr. Fábio Andrade', email: 'fabio@hsl.com.br', obrasAtivas: 0, volume: '680.000', status: 'Em Negociação' },
  { id: '6', initials: 'AV', nome: 'AV Incorporações', cnpj: '67.890.123/0001-45', segmento: 'Incorporadora', contato: 'Alessandra Viana', email: 'av@avincorp.com.br', obrasAtivas: 0, volume: '0', status: 'Inativo' },
  { id: '7', initials: 'SP', nome: 'Supermercados Pão Farto S.A.', cnpj: '78.901.234/0001-56', segmento: 'Varejo', contato: 'Renato Paiva', email: 'renato.paiva@paofarto.com.br', obrasAtivas: 0, volume: '920.000', status: 'Em Negociação' },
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
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Em Negociação') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
