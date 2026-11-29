<template>
  <div id="app">
    <main class="container">
      <h1>Empresas</h1>

      <!-- Loading compartido: impide acciones mientras una operación está activa. -->
      <p v-if="loading" class="status status-loading" role="status">
        Cargando empresas...
      </p>

      <p v-else-if="error" class="status status-error" role="alert">
        {{ error }}
      </p>

      <CompanyTable
        v-else
        :companies="filteredCompanies"
        @toggle-status="handleToggleStatus"
        @delete-company="handleDeleteCompany"
      />

      <!-- Computed: este filtro se recalcula solo cuando cambian companies o showInactive. -->
      <label v-if="!loading && !error" class="filter">
        <input v-model="showInactive" type="checkbox" />
        Mostrar empresas inactivas
      </label>

      <button
        v-if="!loading && !error"
        class="reload"
        type="button"
        @click="loadCompanies"
      >
        Recargar
      </button>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import CompanyTable from './components/CompanyTable.vue'
import { companyApi } from './services/companyApi'
import type { Company } from './types/Company'

// Ref local del padre: es la fuente principal de datos de esta pantalla.
const companies = ref<Company[]>([])
const loading = ref(false)
const error = ref<string | null>(null)
const showInactive = ref(false)

// computed evita recalcular el filtro innecesariamente.
// Hace una transformación derivada del estado: no modifica companies ni ejecuta efectos secundarios.
const filteredCompanies = computed(() => {
  if (showInactive.value) {
    return companies.value
  }

  return companies.value.filter((company) => company.active)
})

async function loadCompanies() {
  loading.value = true
  error.value = null

  try {
    companies.value = await companyApi.getCompanies()
  } catch (caughtError) {
    error.value = caughtError instanceof Error
      ? caughtError.message
      : 'Ocurrió un error inesperado.'
  } finally {
    // finally garantiza la limpieza del estado de carga tanto en éxito como en error.
    loading.value = false
  }
}

async function handleToggleStatus(id: number) {
  loading.value = true
  error.value = null

  try {
    const updatedCompany = await companyApi.toggleStatus(id)

    // Inmutabilidad simple: reemplazamos el elemento para que Vue detecte el cambio.
    companies.value = companies.value.map((company) =>
      company.id === updatedCompany.id ? updatedCompany : company,
    )
  } catch (caughtError) {
    error.value = caughtError instanceof Error
      ? caughtError.message
      : 'No se pudo cambiar el estado.'
  } finally {
    loading.value = false
  }
}

async function handleDeleteCompany(id: number) {
  loading.value = true
  error.value = null

  try {
    await companyApi.deleteCompany(id)

    // Filtrar crea un nuevo array y evita mutar el array original recibido por el hijo.
    companies.value = companies.value.filter((company) => company.id !== id)
  } catch (caughtError) {
    error.value = caughtError instanceof Error
      ? caughtError.message
      : 'No se pudo eliminar la empresa.'
  } finally {
    loading.value = false
  }
}

// onMounted carga datos después de montar el componente padre.
// Se usa aquí para simular la petición inicial de una pantalla real.
onMounted(loadCompanies)
</script>

<style>
:global(*) {
  box-sizing: border-box;
}

:global(body) {
  margin: 0;
  font-family: Inter, system-ui, sans-serif;
  color: #1f2937;
  background: #f3f4f6;
}

.container {
  max-width: 800px;
  margin: 40px auto;
  padding: 24px;
}

.status {
  padding: 12px;
  border-radius: 8px;
}

.status-loading {
  background: #dbeafe;
}

.status-error {
  background: #fee2e2;
  color: #991b1b;
}

.filter,
.reload {
  margin-top: 16px;
}

.filter {
  display: block;
}

.reload {
  border: 0;
  border-radius: 6px;
  padding: 10px 14px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}
</style>
