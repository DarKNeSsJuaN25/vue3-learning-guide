import type { Company } from '../types/Company'

const INITIAL_COMPANIES: Company[] = [
  { id: 1, name: 'Microsoft', active: true },
  { id: 2, name: 'Google', active: false },
  { id: 3, name: 'Amazon', active: true },
]

// Clonamos los datos iniciales para que cada prueba tenga datos independientes.
let companies = INITIAL_COMPANIES.map((company) => ({ ...company }))

function delay<T>(value: T, milliseconds = 700): Promise<T> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(value), milliseconds)
  })
}

/*
 * API falsa:
 * - Las funciones devuelven promesas como haría un cliente HTTP real.
 * - setTimeout simula la latencia del servidor.
 * - No requiere axios ni un backend, por lo que el proyecto es fácil de ejecutar.
 */
export const companyApi = {
  async getCompanies(): Promise<Company[]> {
    return delay(companies.map((company) => ({ ...company })))
  },

  async toggleStatus(id: number): Promise<Company> {
    const company = companies.find((item) => item.id === id)

    if (!company) {
      throw new Error(`No existe la empresa con id ${id}.`)
    }

    company.active = !company.active

    return delay({ ...company })
  },

  async deleteCompany(id: number): Promise<void> {
    if (!companies.some((company) => company.id === id)) {
      throw new Error(`No existe la empresa con id ${id}.`)
    }

    companies = companies.filter((company) => company.id !== id)

    await delay(undefined)
  },
}
