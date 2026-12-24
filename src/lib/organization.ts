import data from '../../../himsisfo-web-content/data/organization.json'

export const groups = Array.from(new Set(data.items.map(person => person.group)))
export const organization = data

export const period = data.period
export const count = data.items.length
export const divisionNames = groups.filter(group => group.startsWith('Divisi '))
export const divisions = divisionNames.length
if (!/^\d{4}\/\d{4}$/.test(period)) throw new Error('Gunakan format periode YYYY/YYYY')
