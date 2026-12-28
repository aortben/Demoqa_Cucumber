# Pruebas automáticas de DemoQA

Pruebas de interfaz sobre [demoqa.com](https://demoqa.com), una web pensada para practicar automatización. Los casos están escritos en español con Gherkin y se ejecutan con Cypress y Cucumber.

## Casos cubiertos

| Sección | Caso | Tipo |
| --- | --- | --- |
| Elements | Mensaje tras un clic en un botón dinámico | Positivo |
| Elements | Envío del formulario Text Box | Positivo |
| Elements | Email con formato incorrecto en Text Box | Negativo |
| Elements | Buscar y editar un registro en Web Tables | Positivo |
| Book Store | Datos de la ficha de un libro | Positivo |
| Forms | Envío del Practice Form con los campos obligatorios | Positivo |
| Forms | Envío del Practice Form vacío | Negativo |
| Widgets | Texto de un tooltip | Positivo |
| Widgets | Cambio de pestaña | Positivo |

Los 9 escenarios pasaron en la última ejecución guardada, de marzo de 2026. El informe está en `cypress/reports/cucumber-html/index.html` y se abre en el navegador después de descargar el repositorio.

## Tecnologías

- Cypress 15
- Cucumber, con `@badeball/cypress-cucumber-preprocessor`
- `multiple-cucumber-html-reporter` para el informe

## Ejecutar las pruebas

Necesitas Node.js 22 y conexión a internet.

```bash
npm ci
npm run cypress:run   # ejecuta las pruebas
npm run report        # genera el informe HTML
```

Para ver las pruebas en el navegador mientras se ejecutan, usa `npx cypress open`.

Los escenarios tienen etiquetas (`@Elementos`, `@Forms`, `@Widgets`, `@Libreria`, `@Negativo`) para poder agruparlos.

## Estructura

```
cypress/e2e/demoqa.feature           Escenarios en Gherkin
cypress/e2e/step_definitions/        Código de cada paso
cypress/reports/                     Resultados e informe HTML
generate-report.js                   Generador del informe
```

## Autor

[Álvaro Ortega Benítez](https://github.com/aortben)
