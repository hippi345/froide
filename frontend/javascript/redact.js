import { createAppWithProps } from './lib/vue-helper'

import PdfRedaction from './components/redaction/pdf-redaction'

export function createRedaction(selector) {
  const app = createAppWithProps(selector, PdfRedaction)
  app.mount(selector)
}

document.addEventListener('DOMContentLoaded', function () {
  createRedaction('#redact')
})
