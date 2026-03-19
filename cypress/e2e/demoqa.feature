@Regresion @DemoQA
Feature: Pruebas automatizadas del Proyecto Final DemoQA
  Como usuario de la plataforma DemoQA
  Quiero poder interactuar con los diferentes elementos y formularios
  Para comprobar que el sistema funciona correctamente

  Background:
    Given que navego a la página principal de DemoQA

  @Elementos @Botones
  Scenario: Interacción con botones dinámicos
    When navego a la sección "Elements" y selecciono "Buttons"
    And hago un clic dinámico en el botón "Click Me"
    Then verifico que aparece el mensaje de clic dinámico

  @Elementos @Formularios
  Scenario: Rellenar y verificar Text Box
    When navego a la sección "Elements" y selecciono "Text Box"
    And relleno el formulario de texto con datos válidos
    And pulso el botón de enviar
    Then el sistema muestra los datos introducidos en el panel inferior

  @Elementos @Negativo
  Scenario: Validación de error en Email del Text Box
    When navego a la sección "Elements" y selecciono "Text Box"
    And introduzco un email con formato inválido
    And pulso el botón de enviar
    Then el campo email muestra un error visual y no se genera el panel de salida

  @Elementos @Tablas
  Scenario: Buscar, editar y verificar en Web Tables
    When navego a la sección "Elements" y selecciono "Web Tables"
    And busco al usuario "Vega" en la tabla
    And edito su registro cambiando el email a "wiwi@correo.com"
    Then verifico que el nuevo email aparece en la primera fila de la tabla

  @Libreria
  Scenario: Verificar libro Speaking JavaScript en Book Store
    When navego a la sección "Book Store Application"
    And busco y selecciono el libro "Speaking JavaScript"
    Then verifico que el título, autor, editorial y enlace son correctos

  @Forms @Positivo
  Scenario: Forms - Rellenar con éxito el Practice Form
    When navego a la sección "Forms" y selecciono "Practice Form"
    And relleno el Practice Form con los campos obligatorios
    And pulso el botón de enviar
    Then aparece el modal confirmando el envío exitoso

  @Forms @Negativo
  Scenario: Forms - Validar error al enviar Practice Form vacío
    When navego a la sección "Forms" y selecciono "Practice Form"
    And pulso el botón de enviar sin rellenar nada
    Then el sistema bloquea el envío y activa las validaciones visuales

  @Widgets @Tooltip
  Scenario: Widgets - Interactuar con un Tooltip
    When navego directamente a la URL "https://demoqa.com/tool-tips"
    And paso el ratón sobre el botón de tooltip
    Then el tooltip flotante se hace visible con el texto correcto

  @Widgets @Pestanas
  Scenario: Widgets - Navegar entre Tabs
    When navego directamente a la URL "https://demoqa.com/tabs"
    And hago clic en la pestaña "Origin"
    Then el panel de contenido muestra el texto correspondiente a la pestaña