const modules = import.meta.glob('./assets/*.{svg,png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default'
})

export function asset(fileName) {
  return modules[`./assets/${fileName}`] ?? ''
}
