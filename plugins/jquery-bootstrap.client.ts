export default defineNuxtPlugin(async () => {
  if (import.meta.client) {
    // Bootstrap 5.3.3 JS bundle
    await import('bootstrap/dist/js/bootstrap.bundle.min.js')

    // jQuery 3.7.1 must be attached to window before Migrate, Slick, and DataTables
    const jqueryModule = await import('jquery')
    const jq = jqueryModule.default || jqueryModule
    ;(window as any).$ = (window as any).jQuery = jq

    await import('jquery-migrate')
    await import('slick-carousel')
    await import('datatables.net-bs5')
  }
})
