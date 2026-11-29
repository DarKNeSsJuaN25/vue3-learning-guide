<template>
  <table>
    <thead>
      <tr>
        <th>Nombre</th>
        <th>Estado</th>
        <th>Acciones</th>
      </tr>
    </thead>

    <tbody>
      <tr v-if="companies.length === 0">
        <td colspan="3">No hay empresas para mostrar.</td>
      </tr>

      <tr v-for="company in companies" :key="company.id">
        <td>{{ company.name }}</td>
        <td>
          <span :class="company.active ? 'active' : 'inactive'">
            {{ company.active ? 'Activa' : 'Inactiva' }}
          </span>
        </td>
        <td>
          <button type="button" @click="toggleStatus(company.id)">
            Cambiar estado
          </button>
          <button type="button" class="delete" @click="deleteCompany(company.id)">
            Eliminar
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import type { Company } from '../types/Company'

/*
 * Runtime props (objeto):
 * - Se usa para validar companies en tiempo de ejecución y para declarar su
 *   contrato público sin depender de genéricos de TypeScript.
 * - PropType<Company[]> se usa porque el runtime necesita conocer que es un
 *   Array y el sistema de tipos necesita conservar la forma Company[].
 */
const props = defineProps({
  companies: {
    type: Array as PropType<Company[]>,
    required: true,
  },
})

/*
 * Runtime emits (array):
 * - Declara los eventos que el hijo puede emitir.
 * - El hijo solo notifica acciones; el padre decide cómo cambiar el estado.
 * - Mantiene la responsabilidad de los datos en el padre y reutiliza el hijo.
 */
const emit = defineEmits([
  'toggleStatus',
  'deleteCompany',
])

function toggleStatus(id: number) {
  emit('toggleStatus', id)
}

function deleteCompany(id: number) {
  emit('deleteCompany', id)
}

// props.expose permite usar explícitamente el valor recibido dentro de este script.
// En el template, Vue también puede utilizar la variable props mediante props.companies.
</script>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 8px;
  overflow: hidden;
}

th,
td {
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
  text-align: left;
}

button {
  margin-right: 8px;
  border: 0;
  border-radius: 6px;
  padding: 8px 10px;
  background: #e5e7eb;
  cursor: pointer;
}

.delete {
  color: #991b1b;
  background: #fee2e2;
}

.active {
  color: #166534;
}

.inactive {
  color: #9a3412;
}
</style>
