<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Equipe</h1>
        <p class="mt-1 text-sm text-muted">
          Colaboradores e prestadores alocados nas obras.
        </p>
      </div>
      <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
        <IconBase name="plus" :size="16" /> Novo membro
      </button>
    </div>

    <CardComponent title="Membros da equipe" subtitle="Filtre por função ou status" icon="users">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar colaborador..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos</option>
            <option value="Ativo">Ativo</option>
            <option value="Afastado">Afastado</option>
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
              <th class="py-3 pr-4 font-medium">Colaborador</th>
              <th class="py-3 pr-4 font-medium">Função</th>
              <th class="py-3 pr-4 font-medium">Obra atual</th>
              <th class="py-3 pr-4 font-medium">Contato</th>
              <th class="py-3 pr-4 font-medium">Desde</th>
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
                  <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-xs font-semibold text-white">
                    {{ row.initials }}
                  </span>
                  <div>
                    <p class="font-medium text-heading">{{ row.nome }}</p>
                    <p class="text-xs text-muted">{{ row.email }}</p>
                  </div>
                </div>
              </td>
              <td class="py-3 pr-4">{{ row.funcao }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.obra }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.telefone }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.desde }}</td>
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
                Nenhum colaborador encontrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} colaboradores</span>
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
onMounted(() => ui.setPageTitle('Equipe'))

const rows = [
  { id: '1', initials: 'CM', nome: 'Carlos Menezes', email: 'carlos@obrapanel.com.br', funcao: 'Engenheiro Civil', obra: 'Residencial Vila Nova', telefone: '(11) 98765-4321', desde: 'Jan 2022', status: 'Ativo' },
  { id: '2', initials: 'FL', nome: 'Fernanda Lopes', email: 'fernanda@obrapanel.com.br', funcao: 'Arquiteta', obra: 'Galpão Industrial Alfa', telefone: '(11) 97654-3210', desde: 'Mar 2021', status: 'Ativo' },
  { id: '3', initials: 'RA', nome: 'Roberto Alves', email: 'roberto@obrapanel.com.br', funcao: 'Mestre de Obras', obra: 'Edifício Comercial Centro', telefone: '(21) 96543-2109', desde: 'Jun 2019', status: 'Ativo' },
  { id: '4', initials: 'JR', nome: 'Juliana Ramos', email: 'juliana@obrapanel.com.br', funcao: 'Engenheira Civil', obra: 'Pavimentação Av. das Flores', telefone: '(19) 95432-1098', desde: 'Set 2020', status: 'Ativo' },
  { id: '5', initials: 'DS', nome: 'Diego Souza', email: 'diego@obrapanel.com.br', funcao: 'Encarregado', obra: '—', telefone: '(13) 94321-0987', desde: 'Fev 2018', status: 'Afastado' },
  { id: '6', initials: 'AF', nome: 'Amanda Ferreira', email: 'amanda@obrapanel.com.br', funcao: 'Arquiteta', obra: 'Torre Panorâmica', telefone: '(41) 93210-9876', desde: 'Out 2023', status: 'Ativo' },
  { id: '7', initials: 'MV', nome: 'Marcos Vieira', email: 'marcos@obrapanel.com.br', funcao: 'Técnico em Edificações', obra: 'Ponte Hídrica Leste', telefone: '(92) 92109-8765', desde: 'Abr 2022', status: 'Ativo' },
  { id: '8', initials: 'PN', nome: 'Patrícia Nunes', email: 'patricia@obrapanel.com.br', funcao: 'Mestra de Obras', obra: 'Condomínio Lago Azul', telefone: '(48) 91098-7654', desde: 'Jul 2020', status: 'Ativo' },
  { id: '9', initials: 'AL', nome: 'Anderson Lima', email: 'anderson@obrapanel.com.br', funcao: 'Pedreiro Especialista', obra: '—', telefone: '(11) 90987-6543', desde: 'Nov 2017', status: 'Inativo' },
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
  if (status === 'Afastado') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
