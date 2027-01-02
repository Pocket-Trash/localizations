import type { LocalizationResource } from "../types/localization.js";

/**
 * es-MX translations for Pocket Trash.
 *
 * This catalog is checked against `LocalizationResource` from
 * `src/types/localization.ts`. When adding a translation key, update that type
 * first, add the required English string in `src/localizations/en-US.ts`, then
 * run `pnpm localization:sync` so this locale gets any missing blank fields.
 * Blank strings fall back to `en-US` at runtime until translated.
 */
export const esMX = {
  app: {
    name: "",
  },
  action: {
    cancel: "Cancelar",
    save: "Guardar",
  },
  error: {
    generic: "Algo salió mal.",
  },
  locale: {
    current: "Idioma actual: {locale}",
  },
  catalog: {
    fountainPenFillingMechanisms: {
      cartridgeConverter: "Cartucho/convertidor",
      screwPiston: "Pistón de rosca",
      buttonPiston: "Pistón de botón",
      springLoadedPiston: "Pistón con resorte",
      vacuumPlunger: "Vacío/émbolo",
      eyedropper: "Cuentagotas",
      bulkfiller: "Bulkfiller",
      pneumatic: "Neumático",
      lever: "Palanca",
      crescent: "Media luna",
    },
    markets: {
      global: "Global",
    },
    penNoseProfiles: {
      cone: "Cónica",
      round: "Redonda",
      step: "Escalonada",
    },
    penPartRoles: {
      actuator: "Actuador",
      clip: "Clip",
      mechanism: "Mecanismo",
      tip: "Punta",
      topCap: "Tapa superior",
    },
    productTypes: {
      "fountain-pen": "Pluma fuente",
      ink: "Tinta",
      nib: "Plumín",
      pen: "Pluma",
      "pen-actuator":
        "Actuador de pluma (p. ej., perno de accionamiento, botón)",
      "pen-clip": "Clip de pluma",
      "pen-mechanism": "Mecanismo de pluma",
      "pen-tip": "Punta de pluma",
      "pen-top-cap": "Tapa superior de pluma",
      refill: "Repuesto",
    },
    refillCompatibilityGroups: {
      energel: "EnerGel",
      parkerG2: "G2 estilo Parker",
      pilotG2: "Pilot G2",
    },
  },
  web: {
    agentMarkdown: {
      imageOriginal: "Archivo original: {type}, {size}",
      imageLinksExpire:
        "Los enlaces de las imágenes vencen el {time}. Vuelve a solicitar esta página para obtener enlaces nuevos.",
      filesOnWebsite:
        "Descarga estos archivos desde esta página del sitio web.",
      llms: {
        summary:
          "Pocket Trash es un catálogo público de objetos de uso diario (EDC), plumas y tintas, con fabricantes, materiales, colecciones y recursos compartidos.",
        markdownHelp:
          "Cada página pública tiene una versión en Markdown en la misma dirección. Envía `Accept: text/markdown` o agrega `.md` a la ruta, por ejemplo `/products.md`. La página de inicio es `/index.md`. Los perfiles, `/users/<name>`, no tienen dirección `.md`.",
        pages: "Páginas",
        api: "API",
        apiReference: "Referencia de la API de usuario",
        openApi: "Documento OpenAPI",
      },
      makerMap: {
        description: "Fabricantes con una ubicación pública.",
        view: "Esta lista muestra los fabricantes dentro de la vista compartida del mapa en {latitude}, {longitude}, zoom {zoom}.",
        emptyView: "No hay fabricantes dentro de esta vista del mapa.",
      },
      refillCompare: {
        description:
          "Una comparación lado a lado de las especificaciones de los repuestos. Los valores marcados como de la foto se midieron a partir de una foto del producto.",
      },
    },
    fountainPen: {
      productType: "Plumas fuente",
      create: "Crear pluma fuente",
      fillingAndFit: "Llenado y compatibilidad",
      fillingMechanisms: "Mecanismos de llenado compatibles",
      connectorFamily: "Familia de conexión",
      cartridgeConverterLength: "Longitud del cartucho o convertidor",
      nibAndSectionOptions: "Opciones de plumín y sección",
      nibConstruction: "Construcción del plumín",
      compatibleNibModels: "Modelos de plumín compatibles",
      defaultNibModel: "Modelo de plumín predeterminado",
      noIncludedNib: "Sin plumín incluido",
      addNibOption: "Agregar opción de plumín",
      removeNibOption: "Quitar opción de plumín",
      sectionOptions: "Opciones de sección de agarre",
      sectionOptionsHelp:
        "Secciones de agarre disponibles, con su montaje y plumín incluido.",
      addSection: "Agregar opción de sección",
      editSection: "Editar opción de sección",
      removeSection: "Quitar opción de sección",
      sectionName: "Nombre de la sección",
      includedNib: "Plumín incluido",
      bodyAndCapabilities: "Cuerpo y características",
      bodySilhouette: "Forma del cuerpo",
      crossSection: "Sección transversal",
      facetCount: "Número de facetas",
      formFactor: "Formato",
      capClosure: "Cierre de la tapa",
      nibDeployment: "Despliegue del plumín",
      finialProfiles: "Opciones de perfil del remate",
      finialProfile: "Perfil del remate",
      addFinialProfile: "Agregar perfil del remate",
      removeFinialProfile: "Quitar perfil del remate",
      postable: "Permite colocar la tapa al escribir",
      postableHelp:
        "El fabricante indica que la tapa se puede colocar de forma segura en la parte posterior de la pluma para escribir.",
      ownerReplaceableNib: "Plumín reemplazable por el propietario",
      hasClip: "Con clip",
      hasInkWindow: "Ventana de tinta",
      capabilityNotes: "Notas sobre las características",
      appearanceHelp:
        "Elige los materiales disponibles de forma independiente. Cada propietario selecciona su propia combinación.",
      nibSetup: "Configuración del plumín",
      fittedSection: "Sección instalada",
      installedNib: "Plumín instalado",
      defaultNib: "Plumín predeterminado",
      ownedNib: "Plumín de tu colección",
      noNib: "Sin plumín instalado",
      addNib: "Agregar plumín",
      addNibAndUse: "Agregar plumín y usarlo",
      nibAdded: "Se agregó {name}.",
      inlineNibSaveError:
        "No se pudo guardar el plumín. El borrador de tu pluma sigue igual. Intenta de nuevo o cancela.",
      sectionWithoutNib:
        "Esta sección se vende sin plumín. Elige un plumín de tu colección o Sin plumín instalado.",
      incompatibleNib:
        "El plumín seleccionado no es compatible con esta sección.",
      confirmCustomization: "Confirmar una instalación personalizada",
      customizationHelp:
        "No hay un montaje compatible registrado para este plumín y esta sección. Confirma que adaptaste la instalación antes de continuar.",
      alreadyInstalled: "Este plumín ya está instalado en otra pluma.",
      unavailableNib: "Elige un plumín disponible que sea de tu propiedad.",
      sectionRequired: "Elige una sección disponible para esta pluma fuente.",
      proprietaryMountMaker:
        "Una sección usa el alojamiento propietario de otro fabricante. Elige un alojamiento estándar o cambia el fabricante de esta pluma para que coincida.",
      options: {
        length: {
          short: "Solo corto",
          long: "Solo largo",
          shortAndLong: "Corto y largo",
        },
        construction: {
          exposed: "Expuesto",
          hooded: "Cubierto",
          semiHooded: "Semicubierto",
          inlaid: "Incrustado",
          integral: "Integral",
        },
        silhouette: {
          cylindrical: "Cilíndrico",
          cigar: "Cigarro / redondeado",
          tapered: "Ahusado / torpedo",
          reverseTapered: "Ahusado inverso",
        },
        crossSection: {
          round: "Redonda",
          faceted: "Facetada",
        },
        formFactor: {
          standard: "Estándar",
          pocket: "De bolsillo",
          desk: "De escritorio",
        },
        capClosure: {
          screw: "De rosca",
          snap: "A presión",
          magnetic: "Magnético",
          bayonet: "De bayoneta",
          capless: "Sin tapa",
        },
        deployment: {
          fixed: "Fijo",
          pushButton: "De botón",
          twist: "De giro",
          bolt: "De cerrojo",
          hybrid: "Híbrido",
        },
      },
    },
    ink: {
      productType: "Tintas",
      create: "Crear tinta",
      details: "Tinta",
      nameHelp: "El nombre del color, sin la línea.",
      line: "Línea",
      lineHelp:
        "La colección impresa en la etiqueta, como Iroshizuku o Edelstein. Déjalo en blanco si no hay ninguna.",
      newLine: "Usar “{line}” como línea nueva",
      colorCode: "Código de color",
      colorCodeHelp: "Por ejemplo, #1105 o No.051",
      primaryColor: "Color principal",
      secondaryColor: "Segundo color",
      chemistry: "Química base",
      waterResistance: "Resistencia al agua",
      properties: "Propiedades",
      limitedEdition: "Edición limitada",
      releaseYear: "Año de lanzamiento",
      cautions: "Advertencias del fabricante",
      cautionsHelp:
        "Se muestra debajo de la descripción en un cuadro de advertencia. Parafrasea al fabricante y enlaza la fuente.",
      availableAs: "Disponible como",
      containerTypes: "Tipos de envase",
      containerTypesHelp: "Frasco, cartuchos o muestra.",
      bottleSizes: "Tamaños de frasco (ml)",
      sampleSizes: "Tamaños de muestra (ml)",
      sizeMl: "Tamaño en ml",
      addSize: "Agregar tamaño",
      removeSize: "Quitar {volume} ml",
      colorFamily: "Familia de color",
      lineAndMaker: "{line} - {maker}",
      containerKind: {
        bottle: "Frasco",
        cartridges: "Cartuchos",
        sample: "Muestra",
      },
      containerWithVolume: {
        bottle: "Frasco, {volume} ml",
        sample: "Muestra, {volume} ml",
      },
      cartridgeTypes: "Tipos de cartuchos",
      connector: "Conexión",
      cartridgeLength: "Longitud del cartucho",
      cartridgeLengths: {
        short: "Corto",
        long: "Largo",
      },
      addCartridges: "Agregar cartuchos",
      removeCartridges: "Quitar {cartridges}",
      cartridgesWithConnector: "Cartuchos: {connector}",
      cartridgesWithConnectorAndLength: "Cartuchos: {connector} ({length})",
      linePage: {
        eyebrow: "Línea de tintas",
        inkCount: "Tintas: {count}",
        documentTitle: "Tintas {line} de {maker}",
        notFound: "Ninguna tinta usa esta línea.",
      },
      makerLines: {
        heading: "Líneas de tintas",
        lineCount: "Tintas en {line}: {count}",
      },
      owned: {
        container: "Envase",
        other: "Otro",
        otherKind: "Tipo de envase",
        volume: "Volumen (ml)",
        listedContainers: "Registrados para esta tinta: {containers}",
        amountLeft: "Cantidad restante",
        amountLeftHelp:
          "Sin abrir, más de la mitad, aproximadamente la mitad, menos de la mitad o vacío.",
        notSet: "Sin definir",
        pensInked: "Plumas entintadas con esta tinta",
        filledFrom: {
          bottle: "Llenada con este frasco",
          sample: "Llenada con esta muestra",
          cartridges: "Llenada con estos cartuchos",
          other: "Llenada con este envase",
        },
        inkedSince: "Desde {date} · Días con tinta: {days}",
      },
      fillLevel: {
        unopened: "Sin abrir",
        moreThanHalf: "Más de la mitad",
        aboutHalf: "Aproximadamente la mitad",
        lessThanHalf: "Menos de la mitad",
        empty: "Vacío",
      },
      pen: {
        heading: "Tinta",
        notInked: "Sin tinta.",
        inkPen: "Entintar pluma",
        changeInk: "Cambiar tinta",
        cleanPen: "Limpiar pluma",
        history: "Historial",
        inkedOn: "Entintada el {date}",
        daysInked: "Días con tinta: {days}",
        cardInked: "Entintada: {ink}",
      },
      inkDialog: {
        title: "Entintar {pen}",
        ink: "Tinta",
        from: "Origen",
        notRecorded: "No registrado",
        inkedOn: "Entintada el",
        cleanedOn: "Limpiada el",
        notes: "Notas",
        notesHelp: "Solo tú puedes ver estas notas.",
        inkedTitle: "Esta pluma está entintada",
        inkedBody: "{ink} desde el {date}. Al guardar, primero se limpia.",
        cleanAndInk: "Limpiar y entintar",
        notListed: "¿No aparece?",
        addToCatalog: "Agrega la tinta al catálogo",
        inked: "Pluma entintada con {ink}.",
        cartridgeMismatch:
          "Son cartuchos {cartridge}. Esta pluma usa cartuchos {pen}.",
        cartridgeOnlyMismatch:
          "Esta tinta solo viene en cartuchos {cartridge}. Esta pluma usa cartuchos {pen}.",
        cartridgeTooLong:
          "Son cartuchos largos. Esta pluma solo usa cartuchos cortos.",
        cartridgeOnlyTooLong:
          "Esta tinta solo viene en cartuchos largos. Esta pluma solo usa cartuchos cortos.",
      },
      cleanDialog: {
        title: "Limpiar {pen}",
        body: "{ink}, entintada el {date}.",
        cleaned: "Pluma limpiada.",
      },
      history: {
        title: "Historial de tinta: {pen}",
        ink: "Tinta",
        inked: "Entintada",
        cleaned: "Limpiada",
        days: "Días",
        notes: "Notas",
        fromItem: "Origen: {item}",
        current: "Actual",
        empty: "Esta pluma aún no se ha entintado.",
        rangeCurrent: "{start} hasta ahora · Días con tinta: {days}",
        range: "{start} a {end} · Días con tinta: {days}",
        editInking: "Editar entintado con {ink}",
        deleteInking: "Eliminar entintado con {ink}",
        editTitle: "Editar entintado",
        deleteConfirm:
          "¿Eliminar el entintado con {ink} del {date}? Esta acción no se puede deshacer.",
        updated: "Entintado actualizado.",
        deleted: "Entintado eliminado.",
      },
      currentlyInked: {
        title: "Entintadas actualmente",
        penCount: "Plumas: {count}",
        pen: "Pluma",
        ink: "Tinta",
        inked: "Entintada",
        days: "Días",
        empty: "No hay plumas entintadas. Entinta una pluma desde su página.",
        emptyLink: "Tus plumas fuente",
      },
      errors: {
        inkingOpen:
          "Esta pluma ya está entintada. Límpiala primero o usa Limpiar y entintar.",
        cleanedBeforeInked:
          "La fecha de limpieza no puede ser anterior a la fecha de entintado.",
        penNotOwned:
          "No se puede entintar una pluma vendida, regalada o perdida.",
        invalidSource:
          "Elige uno de tus propios frascos, muestras o cartuchos de esta tinta.",
        inkInUse:
          "Esta tinta no se puede eliminar mientras esté en una colección o entintada en una pluma.",
        invalidInk: "Elige una tinta que puedas ver en el catálogo.",
        detailRequired: "Las tintas necesitan un color principal.",
        secondaryColorSame:
          "Elige un segundo color distinto del color principal.",
        containerVolumeRequired:
          "Los frascos y las muestras necesitan un tamaño en ml.",
        cartridgeVolume: "Los cartuchos no llevan tamaño.",
        containerDuplicate:
          "Cada tamaño de envase solo se puede agregar una vez.",
        cartridgeFields: "Solo los cartuchos llevan conexión o longitud.",
        cartridgeDuplicate:
          "Cada tipo de cartucho solo se puede agregar una vez.",
        invalidConnector: "Elige una conexión de la lista.",
        tooManyContainers: "Agrega hasta 20 envases.",
        tooManyProperties: "Elige hasta 10 propiedades.",
        releaseYear: "Escribe un año entre 1800 y 2100.",
        noMaterials:
          "Las tintas no admiten materiales, opciones de acabado ni dimensiones.",
      },
      options: {
        chemistry: {
          dye: "Tinte",
          pigment: "Pigmento",
          ironGall: "Ferrogálica",
        },
        waterResistance: {
          none: "No resistente al agua",
          resistant: "Resistente al agua",
          waterproof: "A prueba de agua",
        },
        property: {
          shimmer: "Shimmer",
          sheen: "Sheen",
          shading: "Sombreado",
          scented: "Con aroma",
          fluorescent: "Fluorescente",
          fastDrying: "Secado rápido",
          lubricated: "Lubricada",
          freezeResistant: "Resistente a la congelación",
          document: "Para documentos",
          notForFountainPens: "No apta para plumas fuente",
        },
        limitedEdition: {
          unknown: "Desconocida",
          yes: "Sí",
          no: "No",
        },
      },
    },
    nib: {
      model: "Modelo de plumín",
      productType: "Plumines",
      create: "Crear plumín",
      specification: "Especificaciones del plumín",
      form: "Tipo de plumín",
      standard: "Plumín estándar",
      completeUnit: "Unidad completa específica del fabricante",
      manufacturerSizeCode: "Código de tamaño del fabricante",
      sizeFamily: "Familia de tamaño físico",
      mountingInterface: "Interfaz de montaje",
      offeredWidths: "Grosores de escritura disponibles",
      writingWidth: "Grosor de escritura",
      defaultFeedAndHousing: "Alimentador y alojamiento predeterminados",
      defaultFeedMaterial: "Material predeterminado del alimentador",
      defaultHousingMaterial: "Material predeterminado del alojamiento",
      feedAndHousing: "Alimentador y alojamiento",
      feedMaterial: "Material del alimentador",
      feedNotes: "Notas del alimentador",
      housingMaterial: "Material del alojamiento",
      baseMaterialHelp:
        "El material base define este modelo de plumín. El recubrimiento se registra por separado.",
      widthHelp:
        "Las etiquetas de grosor dependen del fabricante; una misma etiqueta no garantiza el mismo grosor de línea.",
      mountHelp:
        "La compatibilidad depende de la interfaz de montaje, no solo del número de tamaño.",
      plating: "Recubrimiento",
      offeredPlatingStyles: "Estilos de recubrimiento disponibles",
      offeredPlatingMetals: "Metales de recubrimiento disponibles",
      platingStyle: "Estilo de recubrimiento",
      platingMetal: "Metal de recubrimiento",
      bodyCoating: "Recubrimiento del cuerpo del plumín",
      tinesCoating: "Recubrimiento de los gavilanes",
      natural: "Natural / sin recubrimiento",
      platingHelp:
        "Mantén los metales de recubrimiento separados del material base del plumín. Registra las áreas naturales sin recubrimiento.",
      styles: {
        unplated: "Sin recubrimiento",
        full: "Completo",
        partial: "Parcial",
        twoTone: "Bicolor",
        reverseTwoTone: "Bicolor inverso",
      },
      mountKind: {
        standard: "Alojamientos estándar",
        proprietary: "Alojamientos propietarios",
      },
      componentMaterials: {
        plastic: "Plástico",
        ebonite: "Ebonita",
        metal: "Metal",
      },
      validation: {
        baseMaterial: "Elige un material base fijo para este modelo de plumín.",
        width:
          "Elige un grosor de escritura disponible para este modelo de plumín.",
        unplated:
          "Un plumín sin recubrimiento no puede tener un metal de recubrimiento.",
        full: "El recubrimiento completo requiere un metal de recubrimiento.",
        zones:
          "Elige el recubrimiento o el área natural del cuerpo y de los gavilanes del plumín.",
        offering:
          "Elige un recubrimiento disponible para este modelo de plumín.",
        proprietaryMountMaker:
          "Un alojamiento propietario solo es compatible con los plumines de su propio fabricante. Quítalo o cambia el fabricante de este plumín para que coincida.",
      },
    },
    site: {
      name: "",
    },
    search: {
      directory: {
        collectionItemsPlaceholder: "Buscar artículos de colección",
        collectionsPlaceholder: "Buscar colecciones",
        makersPlaceholder: "Buscar fabricantes",
        materialsPlaceholder: "Buscar materiales",
        productsPlaceholder: "Buscar productos",
        resourcesPlaceholder: "Buscar recursos",
      },
      error: "No pudimos completar tu búsqueda. Inténtalo de nuevo.",
      label: "Buscar en Pocket Trash",
      loading: "Buscando…",
      minimumLength: "Escribe al menos 2 caracteres para buscar.",
      modal: {
        navigate: "navegar",
        openResults: "abrir resultados",
        openSearch: "Abrir búsqueda",
        seeAllResults: "Ver todos los resultados",
      },
      noResults: "Ningún resultado coincide con esta búsqueda.",
      pagination: {
        firstPage: "Primera página",
        goToPage: "Ir a la página {page}",
        lastPage: "Última página",
        nextPage: "Página siguiente",
        pageStatus: "Página {page} de {pageCount}",
        previousPage: "Página anterior",
      },
      placeholder: "Buscar productos, colecciones y más",
      resultsCount: "Resultados: {count}",
      tabs: {
        all: "Todo",
        collections: "Colecciones",
        makers: "Fabricantes",
        materials: "Materiales",
        people: "Personas",
        products: "Productos",
        resources: "Recursos",
      },
      title: "Buscar",
      types: {
        collection: "Colección",
        collectionItem: "Artículo de colección",
        maker: "Fabricante",
        material: "Material",
        materialDetail: "Detalle del material",
        person: "Persona",
        product: "Producto",
        resource: "Recurso",
      },
    },
    collectionItemMetadata: {
      addDisclosure: "Agregar precio, estado o notas",
      editDisclosure: "Precio, estado y notas",
      title: "Estado, precios y notas",
      public: "Público",
      private: "Privado",
      publicStatus: "Estado público",
      privateStatus: "Estado privado",
      viewPublicVersion: "Ver versión pública",
      publicVersionTitle: "Versión pública",
      closePublicVersion: "Cerrar versión pública",
      grail: "Santo grial",
      favorite: "Favorito",
      wantToSell: "Quiero vender",
      wantToTrade: "Quiero intercambiar",
      sold: "Vendido",
      pricePaid: "Precio pagado",
      priceSold: "Precio de venta",
      amount: "Importe",
      currency: "Moneda",
      paidIsPublic: "Mostrar públicamente el precio pagado",
      soldIsPrivate: "El precio de venta siempre es privado.",
      saleDate: "Fecha de venta",
      notes: "Notas",
      addNote: "Agregar nota",
      editNote: "Editar nota",
      deleteNote: "Eliminar nota",
      noteName: "Nombre de la nota",
      noteContent: "Contenido de la nota",
      noteVisibility: "Visibilidad de la nota",
      saveNote: "Guardar nota",
      moveNoteUp: "Mover {name} hacia arriba",
      moveNoteDown: "Mover {name} hacia abajo",
      deleteNoteConfirmation:
        "¿Eliminar permanentemente la nota “{name}”? Esta acción no se puede deshacer.",
      noNotes: "Aún no hay notas.",
      publicHidden: "Los metadatos públicos están ocultos actualmente",
      collectionPrivateWarning:
        "Estos metadatos se guardan como públicos, pero permanecen ocultos mientras la colección sea privada.",
      itemPrivateWarning:
        "Estos metadatos se guardan como públicos, pero permanecen ocultos mientras el artículo sea privado.",
      unapprovedWarning:
        "Estos metadatos se guardan como públicos, pero permanecen ocultos hasta que se apruebe el artículo.",
      unavailableWarning:
        "Estos metadatos se guardan como públicos, pero el artículo no está disponible públicamente en este momento.",
      ownerOnlyError:
        "Solo el propietario del artículo puede cambiar estados, precios o notas.",
      statusError: "Elige un estado válido.",
      noteNameError: "Escribe un nombre de nota de entre 1 y 100 caracteres.",
      duplicateNoteNameError: "Ya existe una nota con este nombre.",
      noteContentError:
        "Escribe contenido de entre 5 y 2,000 caracteres para la nota.",
      notePositionError: "Elige una posición válida para la nota.",
      moneyPairError:
        "Ingresa un importe y una moneda, o deja ambos campos vacíos.",
      moneyAmountError:
        "Ingresa un importe no negativo con los decimales que admite la moneda seleccionada.",
      moneyCurrencyError: "Elige una moneda admitida.",
      soldPriceError:
        "El precio de venta requiere un periodo de propiedad finalizado por una venta.",
      saleDateError:
        "Ingresa una fecha de venta válida antes de seleccionar Vendido.",
      saveError:
        "No pudimos guardar los metadatos del artículo. Inténtalo de nuevo.",
    },
    collectionItemStatusTrends: {
      title: "Estados de los artículos de colección",
      chartLabel: "Asignaciones de estado de los artículos de colección",
      tableLabel:
        "Asignaciones de estado y cantidades de artículos de colección",
      status: "Estado",
      assignments: "Asignaciones de estado",
      percentage: "Porcentaje de asignaciones",
      unstatused: "Artículos de colección",
      overlap:
        "Los valores cuentan asignaciones de estado. Un artículo puede tener varios estados, por lo que las cantidades y los porcentajes pueden superar el número de artículos únicos.",
      select: "Mostrar artículos de colección con estado {status}",
      clearSelection: "Borrar selección de estado",
      results: "Artículos de colección con estado {status}",
      empty: "No hay artículos de colección que coincidan con este estado.",
      error: "No pudimos cargar las tendencias de estados. Inténtalo de nuevo.",
      loading: "Cargando tendencias de estados…",
      approximateCount: "Aproximadamente {count} artículos de colección",
      exactPublicCount: "{count} artículos de colección públicos actualmente",
      anonymousProducts: "Productos de los totales anónimos por estado",
      anonymousProductCount:
        "Aproximadamente {count} artículos de colección de {product}",
      privacy:
        "Los totales anónimos requieren al menos cinco participantes y se redondean al múltiplo de cinco más cercano.",
      publicOnly:
        "Solo se muestran artículos disponibles públicamente y estados públicos.",
      soldNoPublicPage:
        "Artículo vendido; no tiene una página pública disponible.",
    },
    trends: {
      activity: "Registros agregados",
      activityChartLabel:
        "Registros agregados a Pocket Trash a lo largo del tiempo",
      activityDate: "Inicio del periodo",
      activityPrivacy:
        "La actividad de colecciones aparece solo cuando al menos cinco coleccionistas agregaron registros en un periodo y se redondea al múltiplo de cinco más cercano. Los puntos faltantes son intervalos protegidos por privacidad.",
      activityRange: "Periodo",
      acquisitions: "Adquisiciones",
      addedToPocketTrash: "Agregados a Pocket Trash",
      allMakers: "Todos los fabricantes",
      allMaterials: "Todos los materiales",
      allMaterialSpecifics: "Todas las aleaciones y grados",
      allProductTypes: "Todos los tipos de producto",
      allProducts: "Todos los productos",
      approximateCollectors: "Coleccionistas aproximados",
      approximateItems: "Artículos aproximados",
      catalogProducts: "Productos del catálogo",
      catalogRecordsAdded: "Registros del catálogo agregados",
      catalogMaterials: "Productos del catálogo por material",
      catalogMaterialsChartLabel:
        "Presencia de productos del catálogo por material",
      chartLabel: "Productos del catálogo por tipo de producto",
      collectionItems: "Artículos de colecciones",
      collectionItemsChartLabel:
        "Artículos actualmente en colecciones por tipo de producto",
      collectionItemsEmpty: "Aún no hay artículos de colecciones disponibles.",
      collectionItemsError:
        "Las tendencias de artículos de colecciones no están disponibles en este momento.",
      collectionItemsPrivacy:
        "Los conteos aparecen solo para tipos de producto con al menos cinco coleccionistas y se redondean al múltiplo de cinco más cercano.",
      collectionItemsStale:
        "Las tendencias de artículos de colecciones pueden estar desactualizadas.",
      collectionItemsSuppressed:
        "Algunos tipos de producto están ocultos porque no alcanzan el umbral de privacidad.",
      collectionItemsSuppressedEmpty:
        "Las tendencias de artículos de colecciones permanecen ocultas hasta alcanzar el umbral de privacidad.",
      collectionMaterials: "Artículos actuales por material",
      collectionMaterialsChartLabel:
        "Presencia de artículos actuales por material",
      collectorMaterials: "Coleccionistas por material",
      collectorMaterialsChartLabel: "Presencia de coleccionistas por material",
      collectors: "Coleccionistas",
      collectorsChartLabel: "Coleccionistas por tipo de producto",
      coverage: "Cobertura: {coverage}%",
      departures: "Salidas",
      empty: "No hay productos del catálogo disponibles para estos filtros.",
      exactValues: "Valores exactos",
      lastUpdated: "Última actualización: {date}",
      lifecycle: "Ciclo de vida de la colección",
      lifecycleChartLabel:
        "Adquisiciones y salidas de colecciones a lo largo del tiempo",
      lifecyclePrivacy:
        "Los conteos aparecen solo cuando al menos cinco coleccionistas contribuyeron en un periodo y se redondean al múltiplo de cinco más cercano. Los puntos faltantes son intervalos protegidos por privacidad.",
      lifecycleStale:
        "Las tendencias del ciclo de vida de colecciones pueden estar desactualizadas.",
      loading: "Cargando tendencias…",
      maker: "Fabricante",
      makerProductsEmpty:
        "No hay datos de fabricantes o productos disponibles para estos filtros.",
      makerProductsError:
        "Las tendencias de fabricantes y productos no están disponibles en este momento.",
      makerProductsPrivacy:
        "Los conteos de fabricantes y productos aparecen solo con al menos cinco coleccionistas y se redondean al múltiplo de cinco más cercano.",
      makerProductsStale:
        "Las tendencias de fabricantes y productos pueden estar desactualizadas.",
      makerProductsSuppressed:
        "Algunos fabricantes o productos están ocultos porque no alcanzan el umbral de privacidad.",
      makers: "Fabricantes más coleccionados",
      makersChartLabel:
        "Fabricantes clasificados por coleccionistas aproximados",
      generalMaterial: "General",
      material: "Material",
      materialSpecific: "Aleación o grado",
      materialsEmpty:
        "No hay datos de materiales disponibles para estos filtros.",
      materialsError:
        "Las tendencias por material no están disponibles en este momento.",
      materialsPrivacy:
        "Los artículos con varios materiales aparecen en cada material correspondiente. Los conteos de colecciones aparecen solo con al menos cinco coleccionistas y se redondean al múltiplo de cinco más cercano.",
      materialsStale:
        "Las tendencias por material pueden estar desactualizadas.",
      materialsSuppressed:
        "Algunos materiales están ocultos porque no alcanzan el umbral de privacidad.",
      materialsSuppressedEmpty:
        "Las tendencias por material permanecen ocultas hasta alcanzar el umbral de privacidad.",
      other: "Otros",
      partsAndAccessories: "Piezas y accesorios",
      partsAndAccessoriesChartLabel:
        "Piezas y accesorios que se poseen actualmente por tipo de producto",
      partsAndAccessoriesEmpty:
        "Aún no hay piezas ni accesorios habilitados disponibles.",
      partsAndAccessoriesError:
        "Las tendencias de piezas y accesorios no están disponibles en este momento.",
      partsAndAccessoriesPrivacy:
        "Los conteos aparecen solo para tipos de producto con al menos cinco coleccionistas y se redondean al múltiplo de cinco más cercano.",
      partsAndAccessoriesStale:
        "Las tendencias de piezas y accesorios pueden estar desactualizadas.",
      partsAndAccessoriesSuppressed:
        "Algunos tipos de producto habilitados están ocultos porque no alcanzan el umbral de privacidad.",
      partsAndAccessoriesSuppressedEmpty:
        "Las tendencias de piezas y accesorios permanecen ocultas hasta alcanzar el umbral de privacidad.",
      penRefillDescription:
        "Compara plumas compatibles y repuestos independientes por formato de repuesto.",
      penRefillTitle: "Plumas y repuestos",
      productType: "Tipo de producto",
      product: "Producto",
      products: "Productos más coleccionados",
      productsChartLabel:
        "Productos clasificados por coleccionistas aproximados",
      range30Days: "30 días",
      range6Months: "6 meses",
      rangeAll: "Todo el tiempo",
      rangeWeek: "1 semana",
      rangeYear: "1 año",
      refillFormat: "Formato de repuesto",
      sliderBodyMaterial: "Material del cuerpo del slider",
      sliderDescription:
        "Explora las distribuciones del catálogo y de colecciones con privacidad protegida para las características de sliders con al menos un 70% de cobertura en el catálogo.",
      sliderPlateMaterial: "Material de las placas",
      sliderPrivacy:
        "Los conteos de colecciones aparecen solo con al menos cinco coleccionistas y se redondean al múltiplo de cinco más cercano.",
      sliderSuppressed:
        "Algunos valores de colecciones están ocultos porque no alcanzan el umbral de privacidad.",
      sliderTitle: "Detalles de sliders",
      spinnerDescription:
        "Explora las distribuciones del catálogo y de colecciones con privacidad protegida para las características de spinners con al menos un 70% de cobertura en el catálogo.",
      spinnerPrivacy:
        "Los conteos de colecciones aparecen solo con al menos cinco coleccionistas y se redondean al múltiplo de cinco más cercano.",
      spinnerSuppressed:
        "Algunos valores de colecciones están ocultos porque no alcanzan el umbral de privacidad.",
      spinnerTitle: "Detalles de spinners",
      standaloneRefills: "Repuestos independientes",
      suppressed: "Oculto",
      title: "Tendencias",
      unspecifiedMaterial: "Sin especificar",
      value: "Valor",
      viewProducts: "Ver productos",
    },
    userTrends: {
      acquisitions: "Adquisiciones",
      collectionCount: "Colecciones",
      collectionHistory: "Historial de la colección",
      collectionHistoryChartLabel:
        "Tamaño, adquisiciones y salidas de la colección a lo largo del tiempo",
      collectionSize: "Tamaño de la colección",
      communityComparison: "Comparación con la comunidad",
      communityPercentage: "Comunidad %",
      communityStale: "Los datos de la comunidad pueden estar desactualizados.",
      communitySuppressed: "Oculto",
      communitySuppressedNote:
        "Algunos valores de la comunidad están ocultos porque no alcanzan el umbral de privacidad.",
      communityUnavailable:
        "La comparación con la comunidad no está disponible en este momento.",
      comparisonDescription:
        "Los porcentajes comparan únicamente la composición; nunca se comparan los tamaños brutos de las colecciones.",
      description: "Explora la composición actual de tu colección.",
      departures: "Salidas",
      empty: "Ningún artículo de tu colección coincide con estos filtros.",
      exactAcquisitionDates: "{count} fechas de adquisición exactas.",
      imputedAcquisitionDates:
        "{count} fechas de adquisición estimadas según cuándo se agregaron los artículos a Pocket Trash.",
      items: "Artículos",
      personalPercentage: "Personal %",
      privateNote: "Solo tú puedes ver estas tendencias personales.",
      title: "Tus tendencias",
    },
    changelog: {
      allCategories: "Todas las categorías",
      copyFailed: "No se pudo copiar el enlace",
      copyLink: "Copiar enlace",
      dateModified: "Fecha de modificación",
      datePublished: "Fecha",
      empty: "Aún no hay entradas en el registro de cambios.",
      emptyCategory: "No hay entradas en esta categoría.",
      linkCopied: "Enlace copiado",
      nextPage: "Página siguiente",
      pageStatus: "Página {page} de {pageCount}",
      previousPage: "Página anterior",
    },
    action: {
      addCollection: "",
      addColor: "Agregar color",
      addFinish: "Agregar acabado",
      addFinishOption: "Agregar opción de acabado",
      addMaker: "",
      addMaterial: "",
      addProduct: "",
      addProductLink: "Agregar enlace del producto",
      addToCollection: "",
      archive: "Archivar",
      clearAllFilters: "Borrar todos los filtros",
      clearCover: "Quitar portada",
      clearSearch: "Borrar búsqueda",
      close: "Cerrar",
      confirmAdd: "",
      delete: "Eliminar",
      deleteCover: "",
      deleteImage: "Eliminar imagen",
      edit: "Editar",
      more: "Más",
      moreFilters: "Más filtros",
      moveFinishOptionDown: "Mover la opción de acabado hacia abajo",
      moveFinishOptionUp: "Mover la opción de acabado hacia arriba",
      moveProductLinkDown: "Mover el enlace del producto {number} hacia abajo",
      moveProductLinkUp: "Mover el enlace del producto {number} hacia arriba",
      removeFinishOption: "Quitar opción de acabado",
      removeProductLink: "Quitar el enlace del producto {number}",
      removeSelection: "Quitar {name}",
      save: "Guardar",
      saveFlag: "Guardar bandera",
      search: "Buscar",
      selectCover: "Usar como portada",
      signIn: "Iniciar sesión",
      signOut: "Cerrar sesión",
      uploadImages: "Subir imágenes",
      view: "Ver",
      viewCollection: "Ver colección",
      viewItem: "Ver artículo",
      viewProductDetails: "Ver detalles del producto",
      visitProductPage: "Visitar página del producto",
      visitProductPageFor: "Visitar la página de producto de {name}",
      visitProductPageNumbered:
        "Visitar la página de producto {number} de {name}",
    },
    admin: {
      config: {
        title: "Configuración y ajustes",
        products: {
          description:
            "Busca tipos de producto y elige cuáles son piezas o accesorios.",
          noResults: "Ningún tipo de producto coincide con tu búsqueda.",
          partOrAccessoryLabel: "Marcar {name} como pieza o accesorio",
          searchPlaceholder: "Buscar tipos de producto",
          updated: "Se actualizó {name}.",
          updateFailed: "No se pudo actualizar {name}.",
        },
        trends: {
          alwaysIncluded: "Siempre incluido",
          description:
            "Elige qué tipos de producto secundarios aparecen en Tendencias. Los tipos de producto principales siempre están incluidos.",
          includeLabel: "Incluir {name} en Tendencias",
          included: "Incluido",
          title: "Tendencias",
          updated: "Se actualizó {name}.",
          updateFailed: "No se pudo actualizar {name}.",
        },
      },
      audit: {
        action: "Acción",
        actor: "Actor",
        actorId: "ID del actor",
        after: "Después",
        before: "Antes",
        coverage: "La cobertura comienza el {date}",
        coveredDomains: "Dominios cubiertos: {domains}",
        deleteAction: "",
        deleteConfirmation: "",
        deletedUser: "Usuario eliminado",
        description:
          "Revisa los cambios administrativos y de productos registrados.",
        exportAction: "",
        exportDescription: "",
        exportReasonPlaceholder: "",
        exportSummary: "",
        exportTitle: "",
        fromDate: "Fecha inicial",
        metadata: "Metadatos",
        noEvents: "Ningún evento de auditoría coincide con estos filtros.",
        noValue: "Ninguno",
        occurred: "Ocurrió",
        olderEvents: "Eventos anteriores",
        owner: "Propietario",
        reason: "Motivo",
        target: "Objetivo",
        targetId: "ID del objetivo",
        targetType: "Tipo de objetivo",
        title: "Registro de auditoría",
        toDate: "Fecha final",
      },
      featureFlags: {
        actions: "Acciones",
        adminOnlyTargeting: "Segmentación solo para admins",
        audience: "Audiencia",
        booleanControls:
          "Controles booleanos para superficies globales, privadas y beta.",
        description: "Descripción",
        displayName: "Nombre visible",
        editFlag: "Editar bandera",
        emailUsernameOrName: "Email, usuario o nombre",
        featureFlags: "Banderas de funciones",
        flag: "Bandera",
        flags: "Banderas",
        globalDefaultEnabled: "Valor global activado",
        newFlag: "Nueva bandera",
        searchUsers: "Buscar usuarios",
        slugPlaceholder: "",
      },
      makers: {
        addLink: "Agregar enlace",
        city: "Ciudad",
        country: "País",
        countryPlaceholder: "Elige un país",
        description:
          "Administra los perfiles de fabricantes y sus URL públicas.",
        editMaker: "Editar {name}",
        empty: "No se encontraron fabricantes.",
        imageAction: "{action} {fileName}",
        imagesEmpty: "Todavía no hay imágenes del fabricante.",
        linkDuplicate: "Este enlace ya está en la lista.",
        linkHostMismatch: "Esta dirección no es de {kind}.",
        linkKind: "Tipo",
        linkName: "Nombre (opcional)",
        linkNameTooLong: "Usa 80 caracteres o menos.",
        links: "Enlaces",
        linksHint:
          "Sitios web y redes sociales en el orden en que se muestran. Pega una URL y el tipo se completa solo. El nombre es opcional.",
        linksTooMany: "Usa 50 enlaces o menos.",
        linkUrl: "URL",
        linkUrlInvalid: "Escribe una dirección https:// completa.",
        location: "Ubicación",
        locationConflict:
          "Este fabricante cambió mientras lo editabas. Vuelve a cargar la página e inténtalo de nuevo.",
        locationHint:
          "Se muestra en el mapa público de fabricantes. Escribe solo lo que el fabricante publica. Agrega un país y una ciudad o un código postal.",
        locationIncomplete: "Agrega un país y una ciudad o un código postal.",
        locationNotFound:
          "Ningún lugar coincide con esta dirección. Revisa la ciudad, el código postal y el país.",
        locationUnavailable:
          "La búsqueda de direcciones no está disponible. Inténtalo de nuevo en un minuto.",
        logo: "Logotipo",
        logoDark: "Logotipo para el tema oscuro",
        logoDuplicate:
          "Este fabricante ya tiene o tuvo {filename}. Elige otro archivo para el logotipo.",
        logoHint:
          "Agrega uno o ambos. Si solo hay uno, se muestra en los dos temas.",
        logoLight: "Logotipo para el tema claro",
        moveLinkDown: "Mover el enlace {number} hacia abajo",
        moveLinkUp: "Mover el enlace {number} hacia arriba",
        openInOsm: "Abrir en OpenStreetMap",
        osmCredit: "© colaboradores de OpenStreetMap",
        phone: "Teléfono",
        phoneInvalid: "Este número de teléfono no es válido.",
        phoneNeedsCountry:
          "Agrega el código de país, como +1, o elige primero el país del fabricante.",
        pin: "Marcador: {latitude}, {longitude}",
        pinned: "Guardado. Ubicado en {place}.",
        pinnedFallback:
          "Guardado. No se encontró la calle, así que el marcador usa {place}.",
        postalCode: "Código postal",
        region: "Provincia o estado",
        removeLink: "Quitar el enlace {number}",
        rootUrl: "Sitio web",
        street: "Dirección",
        title: "Fabricantes",
      },
      users: {
        active: "Activo",
        ban: "Bloquear usuario",
        banned: "Bloqueado",
        description: "Busca usuarios y administra el acceso a sus cuentas.",
        noResults: "No se encontraron usuarios.",
        pendingBan: "Bloqueo pendiente",
        pendingUnban: "Desbloqueo pendiente",
        reasonPlaceholder: "Explica el motivo de esta decisión de acceso",
        title: "Acceso de usuarios",
        unban: "Desbloquear usuario",
        updated: "Se actualizó el acceso del usuario.",
        updateReason: "Actualizar motivo",
        itemApproval: {
          label: "Requerir aprobación para nuevos artículos de colección",
          help: "Los nuevos artículos esperarán aprobación. Las nuevas colecciones seguirán aprobándose automáticamente. Los artículos existentes conservan su estado actual.",
          disabledHelp:
            "Los artículos futuros se aprobarán automáticamente. Los artículos que ya esperan aprobación conservan su estado actual.",
          save: "Guardar configuración",
          saved: "Se guardó la configuración de aprobación de artículos.",
          saveFailed:
            "No se pudo guardar la configuración de aprobación de artículos. Inténtalo de nuevo.",
          conflict:
            "Esta configuración cambió mientras la editabas. Revisa su valor actual antes de guardar.",
          unauthorized:
            "Solo los administradores y administradores del sistema pueden cambiar esta configuración de aprobación de artículos.",
        },
      },
      hub: {
        catalogImageTrash: "Papelera de imágenes del catálogo",
        description: "Administra Pocket Trash.",
        materials: "Materiales",
        sendNotification: "Enviar notificación",
        title: "Panel de administración",
      },
      notifications: {
        send: {
          title: "Enviar notificación",
          description:
            "Envía un título y un mensaje en Markdown a usuarios específicos o a todos.",
          audienceLabel: "Audiencia",
          audienceUsers: "Usuarios elegidos",
          audienceEveryone: "Todos",
          audienceEveryoneHelp: "Todos los usuarios, excepto los bloqueados.",
          recipientSearchLabel: "Buscar usuarios",
          recipientSearchPlaceholder: "Buscar por nombre o email",
          recipientNoResults: "No se encontraron usuarios.",
          recipientsSelected: "Usuarios seleccionados: {count}",
          removeRecipient: "Quitar {name}",
          recipientRequired: "Elige al menos un usuario.",
          titleLabel: "Título",
          titleRequired: "El título es obligatorio.",
          messageLabel: "Mensaje",
          messageRequired: "El mensaje es obligatorio.",
          messageTooLong: "Escribe 5,000 caracteres o menos.",
          noRecall: "No puedes retirar una notificación después de enviarla.",
          submit: "Enviar notificación",
          sending: "Enviando…",
          confirmEveryone: {
            title: "¿Enviar a todos?",
            description:
              "Todos los usuarios, excepto los bloqueados, recibirán esta notificación. No podrás retirarla.",
            confirm: "Enviar a todos",
          },
          success: "Notificación enviada. Destinatarios: {count}",
          failure: "No pudimos enviar esta notificación. Inténtalo de nuevo.",
        },
        title: "Notificaciones",
      },
      settings: {
        title: "Configuración de administración",
        linear: {
          title: "Linear",
          description:
            "Conecta Linear para planificar solicitudes de sugerencias aprobadas.",
          connect: "Conectar Linear",
          connectedAs: "Conectado como {name}",
          update: "Actualizar conexión",
          remove: "Eliminar conexión",
          needsUpdate:
            "Actualiza la conexión para conceder acceso de escritura.",
          actionFailed: "No pudimos actualizar la conexión de Linear.",
        },
      },
      trash: {
        title: "Papelera",
      },
      collectionReview: {
        title: "Revisión de colecciones",
        description:
          "Revisa nuevas colecciones y artículos y administra las decisiones de aprobación.",
        tabs: {
          autoApproved: "Aprobados automáticamente",
          needsApproval: "Necesitan aprobación",
          existingPending: "Pendientes existentes",
          unapproved: "Aprobación denegada o retirada",
        },
        existingPendingHelp:
          "Los artículos que esperaban aprobación antes del lanzamiento siguen ocultos mientras se revisan.",
        searchPlaceholder: "Buscar por colección, artículo o creador",
        typeFilter: "Tipo de contenido",
        allTypes: "Todos los tipos",
        creatorFilter: "Creador",
        ageFilter: "Antigüedad",
        oldestFirst: "Más antiguos primero",
        newestFirst: "Más recientes primero",
        empty: "No hay entradas en esta lista de revisión.",
        emptyFiltered: "Ninguna entrada coincide con estos filtros.",
        loading: "Cargando entradas para revisión…",
        loadFailed:
          "No se pudieron cargar las entradas para revisión. Inténtalo de nuevo.",
        review: "Revisar",
        markReviewed: "Marcar como revisado",
        markedReviewed:
          "Marcado como revisado. La aprobación y la visibilidad no cambian.",
        markReviewedFailed:
          "No se pudo marcar esta entrada como revisada. Inténtalo de nuevo.",
        privateCollection: "Colección privada",
        publicCollection: "Colección pública",
        createdBy: "Creado por {name}",
        createdAt: "Creado el {date}",
        reviewedAt: "Revisado el {date}",
        paginationLabel: "Páginas de revisión de colecciones",
        nextPage: "Página siguiente",
        previousPage: "Página anterior",
        lookupPlaceholder:
          "Busca una colección o artículo, incluidas las entradas ya revisadas.",
        lookupUnavailable: "Esta colección o artículo ya no está disponible.",
      },
      productReview: {
        title: "Revisión de productos",
        description:
          "Revisa los productos del catálogo pendientes de aprobación.",
        empty: "No hay productos pendientes de aprobación.",
        loading: "Cargando productos para revisión…",
        loadFailed:
          "No se pudieron cargar los productos para revisión. Inténtalo de nuevo.",
        searchPlaceholder: "Buscar por producto o creador",
      },
      productChanges: {
        title: "Cambios en productos",
        description:
          "Revisa los cambios y las fotos sugeridos para los productos del catálogo.",
        empty: "No hay sugerencias pendientes de revisión.",
        loading: "Cargando sugerencias de productos…",
        loadFailed:
          "No se pudieron cargar las sugerencias de productos. Inténtalo de nuevo.",
        searchPlaceholder: "Buscar por producto o remitente",
      },
    },
    archive: {
      filters: "Filtros",
      noItems: "Ningún artículo coincide con estos filtros.",
      searchPlaceholder: "Buscar...",
      filter: {
        all: "todos",
        any: "cualquiera",
        matchMode: "Modo de coincidencia de {label}",
      },
      spec: {
        diameter: "Diámetro",
        length: "Longitud",
        weight: "Peso",
      },
      state: {
        archived: "Archivada",
      },
    },
    callout: {
      tone: {
        info: "Información:",
        warning: "Advertencia:",
        danger: "Peligro:",
      },
    },
    catalog: {
      aliases: {
        add: "Agregar",
        count: "Alias: {count}",
        duplicate: "Este producto ya tiene ese nombre alternativo.",
        help: "Otros nombres de este producto que ayudan a encontrarlo en las búsquedas.",
        input: "Nombre alternativo del producto",
        instruction: "Escribe un nombre y luego presiona Enter o Agregar.",
        optional: "Opcional",
        remove: "Quitar el alias {name}",
        required: "Escribe un nombre alternativo del producto.",
        tooLong:
          "Los nombres alternativos del producto deben tener 80 caracteres o menos.",
      },
      addProductType: {
        "fountain-pen": "Agregar pluma fuente",
        ink: "Agregar tinta",
        nib: "Agregar plumín",
        pen: "Agregar pluma",
        "pen-actuator": "Agregar actuador de pluma",
        "pen-clip": "Agregar clip de pluma",
        "pen-mechanism": "Agregar mecanismo de pluma",
        "pen-tip": "Agregar punta de pluma",
        "pen-top-cap": "Agregar tapa superior de pluma",
        refill: "Agregar repuesto",
        slider: "Agregar deslizador",
        "slider-insert": "Agregar inserto para deslizador",
        "slider-plate": "Agregar placa para deslizador",
        spinner: "Agregar spinner",
        "spinner-button": "Agregar botón de spinner",
      },
      allProducts: "Todos los productos",
      approval: {
        approve: "Aprobar producto",
        collectionItem: {
          approve: "Aprobar artículo de la colección",
          reject: "Rechazar artículo de la colección",
          title: "Aprobación del artículo de la colección",
          decline: "Rechazar artículo",
          unapprove: "Retirar aprobación del artículo",
          unapproveReasonLabel:
            "Motivo para retirar la aprobación del artículo",
          unapproveHelp:
            "Esto oculta el artículo a otros usuarios. Su configuración de privacidad no cambia.",
        },
        ownerReasonHelp: "El propietario verá este motivo en su notificación.",
        ownerReasonLabel: "Motivo para el propietario",
        reasonLabel: "Motivo de la decisión",
        reasonPlaceholder: "Explica esta decisión de aprobación",
        reject: "Rechazar producto",
        reverse: "Devolver a pendiente",
        status: {
          approved: "Aprobado",
          pending: "Pendiente de revisión",
          rejected: "Rechazado",
          unapproved: "Aprobación denegada o retirada",
          awaitingApproval: "Pendiente de aprobación",
          approvalRequired: "Requiere aprobación",
        },
        title: "Aprobación del producto",
        approvalStatus: "Estado de aprobación",
        approvedSwitch: "Aprobado",
        decline: "Rechazar producto",
        unapprove: "Retirar aprobación del producto",
        restore: "Restaurar aprobación",
        unapproveReasonLabel: "Motivo para retirar la aprobación del producto",
        declineReasonLabel: "Motivo del rechazo (opcional)",
        declineReasonHelp:
          "El propietario verá esta explicación si la proporcionas.",
        unapproveReasonHelp: "El propietario verá este motivo.",
        reasonRequired: "Escribe un motivo antes de ocultar este contenido.",
        reasonTooLong: "Escribe {maxLength} caracteres o menos.",
        internalNoteLabel: "Nota interna",
        internalNoteHelp: "Solo el personal autorizado puede ver esta nota.",
        internalNotePlaceholder: "Agrega una nota privada para el personal",
        productImpactWarning:
          "Ocultar este producto también puede ocultar artículos de colecciones vinculados a él.",
        privacyHelp: "La aprobación no cambia la configuración de privacidad.",
        reviewTitle: "Revisar {name}",
        selfApproveHelp:
          "Tu artículo está pendiente de revisión. Puedes aprobarlo tú mismo. La privacidad de la colección y del artículo sigue aplicándose.",
        selfRestoreHelp:
          "Otro moderador retiró la aprobación de tu artículo. Puedes restaurarla sin cambiar su configuración de privacidad ni la visibilidad de la colección.",
        conflict:
          "Este contenido cambió mientras lo revisabas. Revisa su estado más reciente antes de guardar. Se conservó tu borrador.",
        reviewLatest: "Revisar la versión más reciente",
        saveFailed: "No se pudo guardar esta decisión. Inténtalo de nuevo.",
        updated: "Aprobación actualizada.",
        unauthorized: "No tienes permiso para moderar este contenido.",
        approvedProductWriteBlocked:
          "Solo el personal autorizado para administrar productos puede cambiar directamente un producto aprobado. Sugiere cambios para su revisión.",
        moderationOff:
          "La moderación de colecciones está desactivada. Un administrador del sistema debe activarla antes de que puedas tomar esta decisión.",
        approveAction: "Aprobar",
        declineAction: "Rechazar",
        openDecline: "Rechazar…",
        declineTitle: "¿Rechazar {name}?",
        currentUser: "Tú",
        switchOn: "Activado",
        switchOff: "Desactivado",
      },
      collectionsWithProduct: "Colecciones con este producto",
      colorEffect: {
        fade: "Degradado",
        solid: "Sólido",
      },
      defaultButton: "",
      deletion: {
        action: "Eliminar producto permanentemente",
        blocked:
          "Este producto está en uso en una colección o en otro producto y no se puede eliminar.",
        confirmation:
          "Entiendo que la eliminación de este producto y sus imágenes no se puede deshacer.",
        description:
          "¿Eliminar {name} permanentemente? Se eliminarán sus imágenes, opciones de acabado, vínculos con materiales y especificaciones. Esta acción no se puede deshacer.",
        failed: "No pudimos eliminar este producto. Inténtalo de nuevo.",
        title: "Eliminar producto",
      },
      error: {
        bearingLength: "",
        colorHex: "Elige un color válido.",
        colorEffectRequired: "Selecciona un efecto de color.",
        colorEffectWithoutColors: "Agrega un color o quita el efecto de color.",
        descriptionLength: "",
        duplicate: "",
        duplicateComponent:
          "Cada acabado o color solo puede seleccionarse una vez.",
        duplicateFinishOption: "Esa opción de acabado ya está en la lista.",
        duplicateProductLink:
          "Cada enlace del producto solo puede agregarse una vez.",
        fadeColors: "Selecciona al menos dos colores para un degradado.",
        finishOptionRequired: "Agrega al menos una opción de acabado.",
        finishRequired: "Selecciona al menos un acabado.",
        form: "",
        positive: "",
        productFinishRequired:
          "Selecciona un acabado del producto o crea un acabado personalizado.",
        productMaterialRequired:
          "Selecciona un material ofrecido por este producto.",
        required: "",
        url: "",
      },
      field: {
        bearing: "",
        button: "",
        buttonDiameter: "",
        colorEffect: "Efecto de color",
        colorValue: "Valor del color",
        colors: "Colores",
        description: "Descripción",
        defaultWeight: "Peso predeterminado",
        finishes: "Acabados",
        finishOptions: "Opciones de acabado",
        maker: "",
        makerProductUrl: "",
        materials: "",
        measurementUnit: "",
        name: "",
        productLink: "Enlace del producto {number}",
        productLinks: "Enlaces del producto",
        productType: "",
        rootUrl: "",
        slug: "",
        spinDiameter: "",
        thickness: "",
        thicknessWithButton: "",
        width: "",
      },
      filter: {
        description:
          "Filtra por tipo de producto, material, acabado, color y fabricante.",
        fadeName: "Degradado {colors}",
        moreOptions: "Más opciones de {label}",
        productTypeAll: "Todos los tipos de producto",
      },
      help: {
        collectionDescriptionOverride:
          "Comienza con la descripción del catálogo. Tus cambios solo se aplican a este artículo. Déjalo en blanco para usar el texto del catálogo. Compatible con Markdown. Máximo 5,000 caracteres.",
        makerProductUrl: "",
        markdownDescription: "",
        productLinks:
          "Agrega enlaces directos a este producto en el orden en que se mostrarán.",
      },
      images: {
        aspectRatioGuideLink: "Leer la guía de tamaño y resolución de imágenes",
        aspectRatioWarning:
          "Esta imagen no tiene una relación de aspecto de 4:3 y se recortará al mostrarse.",
      },
      finishOptionCount: "Opciones de acabado: {count}",
      finishPreview: "Vista previa: {finish}",
      materialCount: "Materiales: {count}",
      materialOptions: {
        addOption: "Agregar opción de material",
        title: "Opción de material",
        help: "Cada opción es una versión diferente de este producto. Agrega varios materiales a una misma opción cuando esa versión los use juntos.",
        addComponent: "Agregar otro material a esta opción",
        material: "Material",
        materialLabel: "Material {number}",
        grade: "Aleación o grado (opcional)",
        gradeLabel: "Aleación o grado (opcional) del material {number}",
        notSpecified: "Sin especificar",
        chooseMaterial:
          "Elige un material para ver las aleaciones o los grados disponibles.",
        noGrades: "No hay aleaciones ni grados registrados para este material.",
        gradeHelp:
          "Las aleaciones y los grados se administran en Administración → Materiales.",
        missing:
          "¿Falta un material? Agrégalo a la lista de materiales para poder usarlo en cualquier producto.",
        addToList: "Agregar a la lista de materiales",
        removeOption: "Quitar esta opción de material",
        removeComponent: "Quitar el material {number} de esta opción",
      },
      materialCombination: {
        add: "Agregar combinación de materiales",
        addSingle: "Agregar material",
        component: "Material {number}",
        duplicate:
          "Cada material solo puede aparecer una vez en una combinación.",
        edit: "Editar combinación de materiales",
        empty: "Agrega al menos un material.",
        title: "Combinación de materiales",
      },
      materialWeights: {
        field: "Peso de {material}",
        title: "Pesos por material",
      },
      noProducts: "",
      notImplemented: "",
      partsAndAccessories: "Piezas y accesorios",
      selectColorEffect: "Selecciona un efecto de color",
      selectColors: "Selecciona colores",
      selectFinishes: "Selecciona acabados",
      selectFinishOption: "Selecciona una opción de acabado",
      selectMaker: "",
      selectMaterial: "Selecciona un material",
      selectMaterials: "",
      selectProductType: "",
      similar: {
        title: "Se encontraron productos similares",
        description:
          "Estos productos de tipo {type} de {maker} tienen nombres similares. Verifica que el tuyo no esté ya en el catálogo antes de agregarlo.",
        blockedDescription:
          "Ya agregaste este producto de tipo {type} de {maker} y está pendiente de revisión. Edítalo en lugar de agregarlo de nuevo.",
        yours: "Tuyo",
        opensInNewTab: "{name} (se abre en una pestaña nueva)",
        goBack: "Volver",
        createAnyway: "Agregar de todos modos",
        editPending: "Editar tu producto pendiente",
        useProduct: "Usar este producto",
        useProductLabel: "Usar {name}",
      },
      actionsLabel: "Acciones del producto",
      visibilityLabel: "Visibilidad",
      approvedCreatorNotice:
        "Tú agregaste este producto. Sugiere cambios o fotos para que el personal los revise.",
      createdApproved:
        "Tu producto se guardó y se aprobó. Su configuración de privacidad sigue aplicándose.",
      createdPending: "Tu producto se guardó y está pendiente de aprobación.",
      suggestions: {
        action: "Sugerir cambios",
        title: "Sugerir cambios a {name}",
        description:
          "Sugiere cambios o fotos para que el personal los revise. El producto publicado no cambia hasta que se apruebe la sugerencia.",
        photos: "Fotos sugeridas",
        privateDraft: "Borrador privado",
        photoPrivacyHelp:
          "Solo tú y los revisores autorizados pueden ver las fotos del borrador.",
        detailsLabel: "Detalles y enlaces a fuentes",
        detailsPlaceholder:
          "Explica tus cambios sugeridos e incluye enlaces a tus fuentes.",
        submit: "Enviar sugerencia",
        submitting: "Enviando sugerencia…",
        submitted: "Tu sugerencia se envió para revisión.",
        submitFailed:
          "No se pudo enviar tu sugerencia. Se conservó tu borrador. Inténtalo de nuevo.",
        existingOpen:
          "Ya tienes una sugerencia abierta para este producto. Edítala en lugar de enviar otra.",
        revise: "Editar sugerencia",
        saveRevision: "Guardar cambios en la sugerencia",
        revisionSaved: "Sugerencia actualizada.",
        uploadFailed:
          "No se pudo subir una foto del borrador. Inténtalo de nuevo antes de enviar la sugerencia.",
        uploadExpired:
          "Esta carga del borrador venció. Vuelve a subir la foto antes de enviar la sugerencia.",
        draftPhotoAlt: "Foto sugerida para {name}",
        removePhoto: "Quitar foto sugerida {number}",
        retentionHelp:
          "Esta sugerencia permanece abierta hasta que se revise. Después de aprobarla o rechazarla, estará disponible durante 60 días. Los cambios aplicados permanecen en el registro de auditoría según su política de retención habitual.",
        status: {
          pending: "Pendiente de revisión",
          approved: "Aprobada",
          declined: "Rechazada",
        },
        reviewTitle: "Revisar cambios a {name}",
        reviewNameTitle: "Revisar nombre del producto",
        proposedName: "Nombre propuesto",
        renameHelp:
          "La dirección web del producto no cambia. Los enlaces existentes seguirán funcionando.",
        field: "Campo",
        original: "Original",
        current: "Actual",
        proposed: "Propuesto",
        noValue: "Sin valor",
        proposedRemoval: "Eliminar valor",
        proposePhotoRemoval: "Sugerir quitar esta foto",
        photoProposedForRemoval: "Sugerida para quitar",
        liveChanged:
          "El personal cambió {fields} después de que enviaste esta sugerencia. Tus cambios se conservan; revisa estos campos antes de guardar.",
        submittedBy: "Enviado por {name}",
        submittedAt: "Enviado el {date}",
        reviewerReasonLabel: "Motivo para el remitente (opcional)",
        reviewerReasonHelp:
          "El remitente verá este motivo si lo proporcionas. Las notas internas del personal permanecen privadas.",
        apply: "Aplicar cambios",
        applyRename: "Aplicar cambio de nombre",
        decline: "Rechazar sugerencia",
        confirmApply: "Confirmar y aplicar cambios",
        applied: "Cambios sugeridos aplicados.",
        declined: "Sugerencia rechazada.",
        applyFailed:
          "No se pudo aplicar esta sugerencia. El producto y la sugerencia no cambiaron. Inténtalo de nuevo.",
        declineFailed:
          "No se pudo rechazar esta sugerencia. Inténtalo de nuevo.",
        stale:
          "El producto cambió después de que se envió la sugerencia. Revisa la versión más reciente y elige qué valor conservar.",
        fieldStale:
          "{field} cambió después de que se envió la sugerencia. Revisa la versión más reciente y elige qué valor conservar.",
        reviewLatest: "Revisar la versión más reciente",
        resolveConflict: "Resolver el conflicto",
        resolveHelp:
          "Después de abrir la versión más reciente, elige un valor para cada conflicto.",
        keepCurrent: "Conservar {value}",
        useProposed: "Usar {value}",
        keepCurrentEmpty: "Conservar el valor vacío actual",
        useProposedRemoval: "Eliminar este valor",
        unchangedFieldsHelp:
          "Todos los demás campos conservan sus valores actuales.",
        conflictsRequired:
          "Elige un valor para cada conflicto antes de aplicar los cambios.",
        changedAgain:
          "El producto volvió a cambiar. Revisa la versión más reciente antes de confirmar.",
        productUnavailable:
          "Este producto ya no está disponible para cambios. Aún puedes rechazar la sugerencia.",
        referenceUnavailable:
          "Un producto o valor relacionado que seleccionaste ya no está disponible. Revisa tus elecciones.",
        unauthorized: "No tienes permiso para revisar esta sugerencia.",
        alreadyResolved: "Esta sugerencia ya se revisó.",
        detailsTooLong: "Escribe {maxLength} caracteres o menos.",
        invalidSourceUrl: "Escribe una URL de origen válida.",
        noChanges:
          "Cambia al menos un campo o agrega o quita una foto antes de enviar la sugerencia.",
      },
    },
    slider: {
      productType: {
        slider: "Deslizadores",
        plate: "Placas para deslizadores",
        insert: "Insertos para deslizadores",
        spinner: "Spinners",
        spinnerButton: "Botones para spinners",
      },
      alias: {
        add: "",
        canonicalLabel: "Término canónico: {label}",
        managementLabel: "",
        matchedContext: "Término coincidente: {alias}",
        preferred: "",
        preferredMakerLabel: "Término del fabricante: {alias}",
      },
      capability: {
        label: "Uso de insertos",
        bodyHosted: "Integrado en el cuerpo",
        insertDriven: "Basado en inserto",
        notRecorded: "Alojamiento de imanes no registrado",
        sliderBodyHoldsMagnets: "El cuerpo del deslizador sostiene los imanes",
        usesInserts: "Este deslizador usa insertos",
      },
      measurement: {
        basis: "Base de las medidas",
        setLevel: "Juego completo emparejado",
        setLevelHelp:
          "Las medidas y el peso de la placa y del inserto describen el juego completo emparejado.",
      },
      appearance: {
        label: "Apariencia",
        materialRequired: "El material es obligatorio",
        optional: "La apariencia es opcional",
        none: "Sin apariencia seleccionada",
        pattern: "Patrón",
        patterns: "Patrones",
        selectPattern: "Selecciona un patrón",
      },
      layout: {
        label: "Distribución de imanes",
        option: "{layout} — {count} clics",
        help: "{layout} tiene {rows} filas, {columns} posiciones longitudinales, {slots} espacios por lado y {clicks} clics.",
      },
      setup: {
        title: "Configuración de imanes",
        default: "Configuración predeterminada",
        defaultDescription:
          "La configuración vigente anunciada en el catálogo. No crea una configuración personalizada guardada.",
        advertisedDefault: "Predeterminada anunciada",
        availableOffers: "Configuraciones de inserto disponibles",
        offer: "Oferta de configuración",
        selectOffer: "Selecciona una oferta de configuración",
        custom: "Configuración personalizada",
        fromScratch: "Crear desde cero",
        liveCatalog: "Configuración vigente del catálogo",
        sourceNote: "Nota de la fuente",
        clickCount: "Cantidad de clics",
        clicks: "{count} clics",
        notRecorded: "No registrado",
      },
      magnet: {
        advanced: "",
        clear: "",
        configuration: "Configuración de imanes",
        configurations: "Configuraciones de imanes",
        deletePresetConfirmation: "",
        differentSides: "",
        layoutChanged: "",
        position: "",
        preset: "",
        presets: "",
        selectPreset: "",
        vocabularyLabel: "Etiqueta de configuración",
        halfA: "Mitad A",
        halfB: "Mitad B",
        slot: "Posición de imán",
        slots: "Posiciones de imanes",
        group: "Grupo de imanes",
        groups: "Grupos de imanes",
        size: "Tamaño del imán",
        grade: "Grado del imán",
        row: "Fila documentada",
        column: "Columna documentada",
        insertionPosition: "Posición de inserción {position}",
        state: {
          occupied: "Ocupada",
          empty: "Vacía",
          unknown: "Desconocida",
        },
      },
      relationship: {
        addInsert: "Agregar inserto",
        plates: "Placas",
        inserts: "Insertos",
        includedInsert: "Inserto incluido",
        includedPlates: "Placas incluidas",
        addPlates: "Agregar placas",
        includedComponents: "Componentes incluidos",
        included: "Incluido",
        installed: "Instalado",
        availableInsertOffers: "Ofertas de inserto disponibles",
        inclusionHelp:
          "Las piezas incluidas describen lo que se vende con este producto. No crean artículos de colección.",
      },
      component: {
        plateSet: "Juego de placas",
        insertSet: "Juego de insertos",
        spare: "Repuesto",
        installedPlate: "Placa instalada",
        installedInsert: "Inserto instalado",
        noPlate: "Sin placa instalada",
        noInsert: "Sin inserto instalado",
        createIncluded: "Crear componente incluido",
        linkExisting: "Vincular componente existente",
        install: "Instalar componente",
        uninstall: "Desinstalar componente",
        replace: "Reemplazar componente",
        detach: "Desvincular componente",
        moveAssembly: "Mover el conjunto completo",
        moveAssemblySummary:
          "Al mover este artículo también se mueven {count} artículos conectados del conjunto.",
        uninstallBeforeTransfer:
          "Desinstala este componente antes de instalarlo en otro deslizador.",
        deleteSliderKeepsComponents:
          "Al eliminar este deslizador, sus componentes quedan como repuestos independientes.",
        deleteComponentDetaches:
          "Al eliminar este componente instalado, se desvincula del conjunto.",
      },
      search: {
        label: "Buscar en el catálogo y las colecciones",
        placeholder:
          "Busca productos, fabricantes, tipos, alias o propietarios",
        matchedAliasContext: "Alias coincidente: {alias}",
        matchedTypeContext: "Tipo de producto coincidente: {type}",
        ownerMatchContext: "Propietario coincidente: {owner}",
        noResults:
          "Ningún producto o artículo de colección coincide con esta búsqueda.",
      },
      filter: {
        description:
          "Filtra por material, acabado, color, fabricante, tipo, patrón o componente exacto.",
        pattern: "Patrón",
        plate: "Placa para deslizador",
        spinnerButton: "Botón de spinner",
        any: "Coincidir con cualquier opción seleccionada",
        all: "Coincidir con todas las opciones seleccionadas",
        resultsAnnouncement: "{count} resultados coincidentes",
      },
      privacy: {
        inherited: "Privacidad heredada",
        inheritedDescription:
          "Este componente instalado usa la privacidad del artículo en el que está instalado.",
        inheritedHelp:
          "Usa el botón de información con un puntero, teclado o toque para saber por qué esta opción de privacidad es de solo lectura.",
        savedPreference:
          "Tu preferencia de privacidad guardada para el componente se restaura cuando se desvincula.",
        staffForcedPrivate:
          "El personal indicó que este componente debe permanecer privado.",
        blockingComponent: "{component} impide que este conjunto sea público.",
      },
      moderation: {
        blockedTitle: "Acción bloqueada",
        publicBlocked:
          "Este conjunto no puede ser público porque un componente instalado no está disponible o el personal lo marcó como privado.",
        installBlocked:
          "Este componente no se puede instalar porque su estado de moderación entra en conflicto con el conjunto.",
        unavailableComponent: "Componente no disponible",
      },
      validation: {
        capabilityRequired: "Elige si este deslizador usa insertos.",
        bodyHostedInsert: "Este deslizador no usa insertos.",
        insertMaterial: "Selecciona exactamente un material para un inserto.",
        alreadyInstalled:
          "Este componente ya está instalado en otro deslizador.",
        differentOwner:
          "Todos los artículos del conjunto deben tener el mismo propietario.",
        unapproved: "Solo se pueden instalar productos aprobados del catálogo.",
        exactProduct:
          "Selecciona una opción de este producto exacto del catálogo.",
        onePlate: "Un deslizador puede tener como máximo una placa instalada.",
        oneInsert:
          "Un deslizador basado en inserto puede tener como máximo un inserto instalado.",
        clickOption: "Selecciona una opción de clic vigente de este inserto.",
        completeConfiguration:
          "Las configuraciones del catálogo deben registrar todas las posiciones obligatorias.",
        unknownSlot:
          "Las configuraciones del catálogo no pueden contener posiciones desconocidas.",
        incompleteSlot:
          "Completa todas las posiciones de imanes antes de guardar.",
        overlappingGroup:
          "Una posición de imán solo puede pertenecer a un grupo.",
        positiveDimension: "Ingresa una dimensión mayor que cero.",
        crossConfiguration:
          "Los grupos de imanes no pueden hacer referencia a posiciones de otra configuración.",
        advertisedDefault:
          "Selecciona como máximo una opción predeterminada anunciada.",
      },
      confirmation: {
        createIncluded:
          "¿Crear este componente incluido como un nuevo artículo de colección?",
        linkIncluded:
          "¿Vincular un artículo de colección existente como este componente?",
        install: "¿Instalar {component} en {slider}?",
        uninstall: "¿Desinstalar {component} y conservarlo como repuesto?",
        replace:
          "¿Reemplazar {current} por {replacement}? El componente actual permanecerá como repuesto.",
        moveAssembly: "¿Mover todo el conjunto instalado a {collection}?",
        deleteStandalone:
          "¿Eliminar permanentemente este artículo independiente? Esta acción no se puede deshacer.",
        deleteInstalledComponent:
          "¿Eliminar permanentemente este componente y desvincularlo del conjunto?",
        deleteSlider:
          "¿Eliminar permanentemente este deslizador y conservar sus componentes como repuestos?",
      },
      empty: {
        noOffers: "No hay ofertas de configuración disponibles.",
        noSearchResults:
          "Ningún producto de deslizador coincide con esta búsqueda.",
        noFilterResults:
          "Ningún producto de deslizador coincide con estos filtros.",
      },
    },
    collections: {
      itemsHeading: "Artículos de colección",
      itemDetails: {
        title: "Detalles del artículo",
        materialsAndFinish: "Materiales y acabado: {name}",
      },
      productPicker: {
        change: "Cambiar producto",
        keep: "Conservar este producto",
        selected: "Producto seleccionado: {name} · {type}",
        resetConfirmation:
          "Cambiar el producto restablecerá el nombre para mostrar, la descripción y los detalles específicos del producto. ¿Quieres continuar?",
        noResults:
          "No hay productos que coincidan. Prueba con otra búsqueda u otro tipo de producto.",
      },
      add: {
        title: "",
      },
      cover: {
        clearConfirmation:
          "¿Quieres quitar la portada actual? La imagen permanecerá en la galería.",
        current: "Portada actual",
        deleteConfirmation: "",
        history: "",
      },
      directory: {
        avatar: "",
        itemCount: "Artículos de la colección: {count}",
        matchingItemCount: "{matching} de {total} artículos de la colección",
      },
      deletion: {
        deleteConfirmation:
          "Entiendo que eliminar esta colección, sus artículos y sus imágenes no se puede deshacer.",
        deleteChoice: "Eliminar permanentemente la colección y sus artículos",
        destination: "Colección de destino",
        itemAction: "Eliminar artículo permanentemente",
        itemConfirmation:
          "Entiendo que eliminar este artículo y sus imágenes no se puede deshacer.",
        itemDescription:
          "¿Quieres eliminar permanentemente {name} de su colección? Se eliminarán sus imágenes y su selección de acabado. Se conservarán los artículos vinculados y los productos del catálogo; se quitará cualquier vínculo de componente instalado con este artículo y los componentes instalados en este artículo quedarán como repuestos.",
        moveAction: "Mover artículos y eliminar",
        moveChoice: "Mover artículos y luego eliminar la colección",
        moveConfirmation:
          "Entiendo que esta colección y sus imágenes de portada se eliminarán permanentemente. Se conservarán los artículos movidos y sus imágenes.",
        moveSummary: "Mover {count} artículos a {destination}.",
        noDestination: "Crea otra colección antes de mover artículos.",
        open: "Eliminar o archivar",
        action: "Eliminar colección permanentemente",
        title: "¿Eliminar {name} permanentemente?",
        collectionReasonLabel: "Motivo para eliminar la colección",
        itemReasonLabel: "Motivo para eliminar el artículo",
        reasonRequired:
          "Escribe un motivo para eliminar este contenido permanentemente.",
        descriptionZero:
          "Esto elimina permanentemente la colección vacía. No se puede deshacer.",
        descriptionOne:
          "Esto elimina permanentemente la colección y su único artículo, aunque esté oculto. No se puede deshacer.",
        descriptionMany:
          "Esto elimina permanentemente la colección y sus {count} artículos, incluidos los que no son visibles públicamente. No se puede deshacer.",
        confirmationZero:
          "Entiendo que esta colección vacía se eliminará permanentemente.",
        confirmationOne:
          "Entiendo que la colección y su único artículo se eliminarán permanentemente.",
        confirmationMany:
          "Entiendo que la colección y sus {count} artículos se eliminarán permanentemente.",
        submitZero: "Eliminar colección vacía",
        submitOne: "Eliminar colección y 1 artículo",
        submitMany: "Eliminar colección y {count} artículos",
        staleTitle: "Revisar la colección actualizada",
        staleZero:
          "{name} cambió desde que abriste este diálogo. Ahora está vacía. Revisa y confirma de nuevo.",
        staleOne:
          "{name} cambió desde que abriste este diálogo. Ahora contiene 1 artículo. Revisa y confirma de nuevo.",
        staleMany:
          "{name} cambió desde que abriste este diálogo. Ahora contiene {count} artículos. Revisa y confirma de nuevo.",
        staleItem:
          "Este artículo cambió desde que abriste este diálogo. Revísalo antes de confirmar su eliminación.",
        confirmationRequired:
          "Revisa y confirma el contenido actual de la colección antes de eliminarla.",
        unauthorized:
          "Solo los administradores y administradores del sistema pueden eliminar permanentemente la colección o el artículo de otro usuario.",
        failed: "No se pudo eliminar esta colección. Inténtalo de nuevo.",
        itemFailed: "No se pudo eliminar este artículo. Inténtalo de nuevo.",
        deleted: "Colección eliminada permanentemente.",
        itemDeleted: "Artículo eliminado permanentemente.",
      },
      duplicateWarning: "",
      edit: {
        noFields: "",
        title: "",
      },
      empty: "",
      emptyCollections: "",
      productSelector: "Selector de producto",
      error: {
        chooseCollection: "",
        syncIncomplete: "",
        upload:
          "La colección se guardó, pero no se pudieron subir sus imágenes. Inténtalo de nuevo desde Editar colección.",
      },
      gallery: {
        deleteConfirmation:
          "¿Quieres eliminar permanentemente esta imagen de la colección? Esta acción no se puede deshacer.",
        imagesHelp:
          "Elige de 1 a {maxImages} imágenes. Si la colección no tiene portada, la primera imagen será la portada. Cada imagen puede pesar hasta {maxFileSize}; todos los archivos de esta carga pueden pesar hasta {maxSessionSize} en total.",
        nextPage: "Página siguiente",
        owner: "Propietario: {owner}",
        pageStatus: "Página {page} de {pageCount}",
        previousPage: "Página anterior",
        title: "Galería",
      },
      lifecycle: {
        acquisitionDate: "Fecha de adquisición",
        acquisitionDateUnknown: "Se desconoce la fecha de adquisición",
        currentlyOwned: "Actualmente en la colección",
        departureDate: "Fecha de salida",
        entryReason: "Motivo de adquisición",
        error: {
          date: "Ingresa una fecha válida.",
          departure: "Agrega la fecha y el motivo de salida.",
          order:
            "La fecha de salida no puede ser anterior a la fecha de adquisición.",
        },
        exitReason: "Motivo de salida",
        imputed:
          "Fecha estimada a partir de cuándo se agregó este artículo a Pocket Trash",
        newPeriod: "Registrar este artículo como readquirido",
        reason: {
          entry: {
            gift: "Regalo",
            made: "Fabricación propia",
            other: "Otro",
            purchase: "Compra",
            trade: "Intercambio",
            unknown: "Desconocido",
          },
          exit: {
            disposed: "Desecho",
            gift: "Regalo",
            lost: "Pérdida",
            other: "Otro",
            sale: "Venta",
            trade: "Intercambio",
          },
        },
        recordedEnd: "Salida registrada el {date}",
        recordedStart: "Adquisición registrada el {date}",
        title: "Historial de propiedad",
      },
      field: {
        collection: "",
        cover: "",
        description: "",
        displayName: "Nombre para mostrar",
        name: "",
        serialNumber: "Número de serie",
        summary: "Resumen",
      },
      finishChoice: {
        custom: "Acabado personalizado",
        product: "Acabado del producto",
      },
      placeholder: {
        description: "",
        name: "",
        summary: "Resume esta colección",
      },
      select: {
        addNew: "",
        placeholder: "",
      },
      serial: {
        hasSerialNumber: "Este artículo tiene un número de serie",
      },
      visibility: {
        privateCallout:
          "Esta colección es privada, así que este artículo no puede hacerse público aquí.",
      },
      moderation: {
        actionsLabel: "Acciones de la colección",
        itemActionsLabel: "Acciones del artículo de la colección",
        title: "Aprobación de la colección",
        approve: "Aprobar colección",
        decline: "Rechazar colección",
        unapprove: "Retirar aprobación de la colección",
        unapproveReasonLabel:
          "Motivo para retirar la aprobación de la colección",
        unapproveHelp:
          "Esto oculta la colección y su contenido a otros usuarios. Cada artículo conserva su estado de aprobación actual.",
        restoreHelp:
          "Al restaurar la aprobación, solo vuelven a ser visibles los artículos que cumplen los requisitos. Cada artículo conserva su estado de aprobación y su configuración de privacidad.",
        ownerCollectionUnapproved:
          "Otros usuarios no pueden ver esta colección ni sus artículos. Un moderador debe restaurar la aprobación antes de que puedas mover artículos.",
        ownerItemUnapproved:
          "Otros usuarios no pueden ver este artículo hasta que un moderador restaure su aprobación y su configuración de privacidad lo permita.",
        ownerItemPending:
          "Tu artículo se guardó. Seguirá oculto a otros usuarios mientras espera aprobación.",
        ownerCollectionApproved:
          "Tu colección se guardó y se aprobó. Su configuración de privacidad sigue aplicándose.",
        ownerItemApproved:
          "Tu artículo se guardó y se aprobó. Su configuración de privacidad y la visibilidad de la colección siguen aplicándose.",
        ownerReason: "Motivo del moderador",
        ownerReasonValue: "Motivo del moderador: {reason}",
        moveBlocked:
          "Se retiró la aprobación de esta colección. No puedes sacar artículos de ella hasta que un moderador restaure la aprobación.",
        installBlocked:
          "Se retiró la aprobación de la colección de este artículo o de un componente vinculado. Un moderador debe restaurarla antes de la instalación.",
        collectionHiddenWarning:
          "Estos metadatos están guardados como públicos, pero permanecen ocultos hasta que se apruebe la colección.",
        collectionApproved: "Colección aprobada.",
        itemApproved: "Artículo aprobado.",
        collectionDeclined: "Colección rechazada.",
        itemDeclined: "Artículo rechazado.",
        collectionUnapproved: "Se retiró la aprobación de la colección.",
        itemUnapproved: "Se retiró la aprobación del artículo.",
        approvalRestored: "Aprobación restaurada.",
        rollout: {
          title: "Moderación de colecciones",
          switchLabel: "Moderar nuevas colecciones y artículos",
          help: "Cuando está activada, las nuevas colecciones y artículos se aprueban automáticamente y esperan revisión en Aprobados automáticamente, excepto los artículos de usuarios que requieren aprobación. Los moderadores también pueden rechazar, retirar la aprobación y restaurar colecciones. Cuando está desactivada, los nuevos artículos esperan aprobación como antes y las decisiones existentes se mantienen.",
          statusOn: "La moderación de colecciones está activada.",
          statusOff:
            "La moderación de colecciones está desactivada. Los nuevos artículos esperan aprobación y las decisiones sobre colecciones no están disponibles.",
          turnedOn: "La moderación de colecciones ahora está activada.",
          turnedOff: "La moderación de colecciones ahora está desactivada.",
          conflict:
            "Otro administrador cambió esta configuración. Revisa su valor actual antes de intentarlo de nuevo.",
          saveFailed:
            "No se pudo cambiar la moderación de colecciones. Inténtalo de nuevo.",
          unauthorized:
            "Solo los administradores del sistema pueden cambiar la moderación de colecciones.",
        },
      },
    },
    pens: {
      admin: {
        action: {
          "clear-refill-outline": "Borrar el contorno del repuesto",
          "compatibility-assertion": "Agregar relación de compatibilidad",
          "compatibility-assertion-remove":
            "Eliminar relación de compatibilidad",
          "compatibility-group": "Agregar grupo de compatibilidad",
          "compatibility-membership": "Agregar pertenencia de compatibilidad",
          "compatibility-membership-remove":
            "Eliminar pertenencia de compatibilidad",
          "offering-identifier": "Agregar identificador de oferta",
          "refill-ink-color": "Agregar color de tinta del repuesto",
          "refill-offering": "Agregar oferta de repuesto",
          "refill-offering-tip-style":
            "Cambiar el estilo de punta de la oferta de repuesto",
          "refill-tip-style": "Agregar estilo de punta del repuesto",
        },
        actionLabel: "Acción",
        aliases: "Alias",
        and: "y",
        clearOutlineHelp:
          "Elimina el contorno trazado y los valores de la punta medidos a partir de la foto. Un contorno nuevo requiere una carga de datos revisada.",
        compatibilityGroup: "Grupo de compatibilidad",
        compatibilityMembership: "Pertenencia de compatibilidad",
        compatibilityRelationship: "Relación de compatibilidad",
        currentTipStyle: "Estilo de punta actual",
        heading: "Administración de plumas",
        identifier: "Identificador",
        identifierKind: {
          makerCode: "Código del fabricante",
          sku: "SKU",
        },
        identifierKindLabel: "Tipo de identificador",
        inkColor: "Color de tinta",
        mechanism: "Mecanismo",
        name: "Nombre",
        newTipStyle: "Estilo de punta nuevo",
        noOutline: "Este repuesto no tiene contorno.",
        offering: "Oferta",
        offeringOption: "{size} · {color} · {style}",
        refillModel: "Modelo de repuesto",
        registeredGroup: "Grupo registrado",
        requiredTip: "Punta de pluma requerida",
        slug: "Slug",
        target: "Destino",
        targetType: {
          group: "Grupo de repuestos",
          refill: "Repuesto individual",
        },
        targetTypeLabel: "Tipo de destino",
        tipSize: "Tamaño de punta",
        tipStyle: "Estilo de punta",
        tipStyleCollision:
          "Otra oferta de este repuesto ya tiene este estilo de punta, tamaño y color de tinta.",
        tipStyleStale:
          "El estilo de punta de esta oferta cambió desde que abriste el editor. Vuelve a cargar la página e inténtalo de nuevo.",
        tipStyleUnchanged: "Esta oferta ya tiene ese estilo de punta.",
      },
      collection: {
        installedParts: "Piezas instaladas",
        noInstalledParts: "No hay piezas instaladas",
        noRefill: "Sin repuesto instalado",
        noRefillOffering: "Sin oferta de repuesto seleccionada",
        notSupported: "Compatibilidad no registrada para esta configuración",
        unlistedConfirmation:
          "No se ha registrado la compatibilidad de esta pieza. Instalarla puede requerir modificaciones. ¿Quieres continuar?",
        refill: "Repuesto instalado",
        refillOffering: "Oferta de repuesto",
      },
      installedActuation: {
        selector: "Pieza que acciona {name}",
        help: "Elige una pieza de tu colección. Un clip con la función de actuador cumple ambas funciones y se instala una sola vez.",
        none: "Ninguna pieza actuadora seleccionada",
        recorded: "Esta combinación está registrada en el catálogo.",
        warning: "Esta combinación no está registrada en el catálogo.",
        confirmation:
          "La compatibilidad entre {actuator} y {mechanism} no está registrada. Esta configuración puede requerir personalización. ¿Quieres continuar?",
        confirmationRequired:
          "Confirma la personalización de esta nueva combinación de actuador y mecanismo.",
        invalid:
          "Elige una pieza instalada con la función de actuador y un mecanismo físico instalado distinto.",
        summary: "{actuator} acciona {mechanism}",
      },
      actuation: {
        mechanisms: "Mecanismos que acciona esta pieza",
        parts: "Piezas que accionan este mecanismo",
        help: "Vincula aquí las piezas y los mecanismos físicos. Estos vínculos no agregan compatibilidad con una pluma.",
        roleInUse:
          "Elimina los vínculos de esta pieza con los mecanismos y guarda antes de quitarle la función de actuador.",
        invalid:
          "Elige piezas con la función de actuador y productos de mecanismo físicos distintos y visibles.",
        operates: "Acciona",
        operatedBy: "Accionado por",
      },
      partRoles: {
        heading: "¿Qué funciones tiene esta pieza?",
        help: "Selecciona todas las funciones que cumple esta única pieza física. Su tipo de producto sigue siendo el mismo.",
        primary: "Obligatoria por el tipo de producto",
        samePart: "Una pieza, varias funciones",
        inUse:
          "No se puede quitar esta función mientras la pieza tenga plumas compatibles o ejemplares instalados.",
      },
      interchangeableParts: {
        yes: "Sí",
        no: "No",
        heading: "Piezas intercambiables",
        help: "¿Se puede cambiar esta pieza por otra de distinto diseño, material o versión sin modificaciones? Reemplazarla por un repuesto idéntico no cuenta. Se da por hecho que la pluma incluye sus piezas de fábrica.",
        customization: "Requiere modificaciones",
        confirmationTitle: "Confirmar modificación",
        confirmation:
          "Normalmente, esta pieza no es intercambiable en esta pluma. Cambiarla requiere modificaciones. ¿Quieres continuar?",
        continue: "Sí, continuar",
      },
      compatibleParts: {
        heading: "Piezas compatibles",
      },
      field: {
        aliases: "Alias",
        compatibleRefills: "Repuestos compatibles",
        refillModel: "Modelo de repuesto",
      },
      productType: {
        actuator: "Actuadores de pluma",
        clip: "Clips de pluma",
        mechanism: "Mecanismos de pluma",
        pen: "Plumas",
        refill: "Repuestos",
        tip: "Puntas de pluma",
        topCap: "Tapas superiores de pluma",
      },
      refill: {
        barrelMaterial: {
          metal: "Metal",
          plastic: "Plástico",
        },
        compare: "Comparar con otros repuestos",
        compatiblePens: "Plumas compatibles",
        error: {
          decimal: "Ingresa milímetros con hasta 2 decimales.",
          diameterMax: "Ingresa un valor menor a 20 mm.",
          lengthMax: "Ingresa un valor menor a 300 mm.",
          sourceRequired: "Elige de dónde proviene este valor.",
          tipLengthTooLong:
            "La longitud de la punta debe ser menor que la longitud del repuesto.",
          valueRequired: "Ingresa un valor o borra su fuente.",
        },
        facts: {
          barrelDiameter: "Diámetro del cuerpo",
          barrelMaterial: "Material del cuerpo",
          compatibilityGroups: "Grupos de compatibilidad",
          constructionNote:
            "El ajuste y el recorte dependen de cómo está fabricado el repuesto",
          fromPhoto: "de la foto",
          fromPhotoHelp:
            "Medido a partir de una foto del producto, no de una especificación publicada.",
          heading: "Tamaño físico",
          inkType: "Tipo de tinta",
          length: "Longitud",
          measurementHelp: "Milímetros, hasta 2 decimales.",
          notSet: "Sin definir",
          outlineWarning:
            "Este repuesto tiene un contorno trazado. Si cambias su longitud, el diámetro del cuerpo, el fabricante o el modelo, se eliminan el contorno y los valores de la punta medidos a partir de la foto.",
          pressurizedNote: "Presurizado: no lo cortes",
          tipDiameter: "Diámetro de la punta",
          tipDiameterSource: "Fuente del diámetro de la punta",
          tipLength: "Longitud de la punta",
          tipLengthSource: "Fuente de la longitud de la punta",
        },
        inkType: {
          ballpoint: "Bolígrafo",
          gel: "Gel",
          "hybrid-ballpoint": "Bolígrafo híbrido",
          "pressurized-ballpoint": "Bolígrafo presurizado",
          rollerball: "Rollerball",
        },
        noCompatiblePens: "No hay plumas compatibles registradas.",
        offerings: "Ofertas de repuesto",
        requiresTip: "Requiere {tip}",
        valueSource: {
          photo: "De la foto",
          spec: "Especificación publicada",
        },
      },
    },
    serviceHistory: {
      title: "Historial de servicio",
      ownerOnly: "Solo tú puedes ver el historial de servicio de tu pluma.",
      empty: "Aún no hay servicios registrados.",
      add: "Agregar entrada de servicio",
      servicedOn: "Fecha",
      description: "Trabajo realizado",
      descriptionHelp: "Por ejemplo, se cambió el saco por uno de silicona.",
      servicedBy: "Realizado por (opcional)",
      byline: "Por {name}",
      deleteConfirm: "¿Eliminar la entrada de servicio del {date}?",
      added: "Entrada de servicio agregada.",
      updated: "Entrada de servicio guardada.",
      deleted: "Entrada de servicio eliminada.",
    },
    currency: {
      aud: "",
      cad: "",
      chf: "",
      eur: "",
      gbp: "",
      jpy: "",
      nzd: "",
      usd: "",
    },
    error: {
      expectedJsonRequestBody: "",
      invalidCurrencyCode: "",
      invalidDimensionUnit: "",
      invalidLocale: "",
      invalidLogClientKey: "",
      invalidMeasurementSystem: "",
      invalidTheme: "",
      invalidWeightUnit: "",
      missingSetting: "",
      settingsSaveFailed: "",
      userSettingsObject: "",
    },
    erasure: {
      self: {
        title: "Eliminar cuenta",
        description:
          "Borra permanentemente tu cuenta de Pocket Trash y los datos vinculados con ella.",
        open: "Eliminar mi cuenta",
        dialogTitle: "¿Eliminar tu cuenta?",
        dialogIntro:
          "La eliminación comienza de inmediato y no se puede cancelar.",
        deletedData:
          "Se eliminarán tu perfil, configuración, colecciones, elementos de colecciones, recursos y archivos cargados.",
        productsRemain:
          "Los productos que enviaste pueden permanecer en el catálogo sin atribución a ti.",
        retention:
          "Las copias de seguridad, cachés y registros de seguridad pueden conservar datos limitados hasta que venzan sus periodos de retención documentados.",
        publicCopies:
          "Las copias guardadas o compartidas por otras personas no se pueden retirar.",
        confirm:
          "Entiendo que esta acción es permanente y no se puede cancelar.",
        submit: "Eliminar permanentemente mi cuenta",
        failure:
          "No se pudo iniciar la eliminación de la cuenta. Inténtalo de nuevo.",
      },
      status: {
        title: "Eliminación de cuenta",
        processing: "Eliminación en curso",
        processingDescription:
          "Tu cuenta está restringida mientras Pocket Trash elimina los datos vinculados con ella.",
        needsSupport: "La eliminación necesita asistencia",
        needsSupportDescription:
          "No pudimos completar automáticamente todos los pasos de eliminación. Comunícate con soporte e incluye el ID de solicitud que aparece abajo.",
        completed: "Cuenta eliminada",
        completedDescription:
          "Tu cuenta de Pocket Trash y los datos vinculados con ella en los sistemas activos se eliminaron.",
        requestId: "ID de solicitud: {requestId}",
        support: "Contactar a soporte",
      },
      admin: {
        navigation: "Eliminación de cuentas",
        title: "Eliminación de cuentas",
        description:
          "Inicia o reintenta una solicitud de privacidad verificada. No ingreses información personal en la referencia.",
        emailLabel: "Correo de la cuenta de Clerk",
        emailPlaceholder: "usuario@ejemplo.com",
        findTarget: "Buscar cuenta",
        findingTarget: "Buscando cuenta…",
        targetNotFound: "Ninguna cuenta de Clerk coincide con ese correo.",
        targetLabel: "Cuenta objetivo",
        verificationMethodLabel: "¿Cómo se verificó la solicitud?",
        authenticatedRequest: "Solicitud de privacidad autenticada",
        verifiedEmail: "Correo de Clerk verificado manualmente",
        referenceLabel: "Referencia opaca de la solicitud",
        referenceDescription:
          "Usa un ID de ticket o solicitud. No ingreses nombres, correos electrónicos ni detalles de la solicitud.",
        start: "Iniciar eliminación",
        starting: "Iniciando eliminación…",
        requestTitle: "Solicitud de eliminación",
        statusLabel: "Estado: {status}",
        errorLabel: "Código de error: {errorCode}",
        retry: "Reintentar eliminación",
        retrying: "Reintentando eliminación…",
        failure: "La acción de eliminación falló.",
      },
      productNotice:
        "Los productos que envíes pueden permanecer en el catálogo sin atribución después de que se elimine tu cuenta.",
    },
    feedback: {
      title: "Sugerencias",
      board: {
        empty: "No hay sugerencias activas que coincidan con tu búsqueda.",
        error: "No pudimos cargar las sugerencias.",
        loading: "Cargando sugerencias…",
        searchLabel: "Buscar sugerencias",
        searchPlaceholder: "Buscar solicitudes",
      },
      details: {
        open: "Ver detalles de {title}",
        title: "Detalles de la solicitud",
      },
      duplicates: {
        description: "Estas solicitudes pueden corresponder a tu idea.",
        submitAnyway: "Enviar de todos modos",
        title: "Solicitudes similares",
        upvote: "Votar por esta solicitud",
      },
      new: {
        title: "Enviar sugerencia",
        description: "Comparte una idea o reporta un problema.",
        titleLabel: "Título",
        titleHelp: "Máximo 120 caracteres.",
        descriptionHelp: "Máximo 5,000 caracteres.",
        categoryLabel: "Categoría (opcional)",
        categoryPlaceholder: "Selecciona una categoría",
        submit: "Enviar solicitud",
        submitting: "Enviando...",
        success: "Sugerencia enviada.",
        failure: "No pudimos enviar esta solicitud.",
        limit: "Puedes tener hasta 60 solicitudes activas.",
      },
      myRequests: {
        title: "Mis solicitudes",
        empty: "Aún no has enviado ninguna solicitud.",
        error: "No pudimos cargar tus solicitudes.",
        loading: "Cargando solicitudes…",
        nextPage: "Página siguiente",
        noResults: "Ninguna solicitud coincide con tu búsqueda.",
        previousPage: "Página anterior",
        searchLabel: "Buscar mis solicitudes",
        searchPlaceholder: "Buscar solicitudes",
      },
      admin: {
        navigation: {
          allActive: "Todas activas",
          active: "Planificadas",
          archive: "Archivo",
          requests: "Solicitudes",
        },
        plan: {
          action: "Planificar",
          title: "Planificar solicitud",
          typeLabel: "Crear en Linear",
          issue: "Incidencia",
          project: "Proyecto",
          assignIssue: "Asignarme",
          leadProject: "Asignarme como líder del proyecto",
          labels: "Etiquetas",
          submit: "Crear y planificar",
          loading: "Cargando opciones de Linear…",
          success: "Solicitud planificada en Linear.",
          failure:
            "No pudimos crear esto en Linear. Puedes volver a intentarlo de forma segura.",
          connectionRequired:
            "Conecta o actualiza Linear en Configuración de administración antes de planificar.",
          settingsLink: "Abrir Configuración de administración",
        },
        sync: {
          action: "Sincronizar",
          connectionRequired:
            "Conecta o actualiza Linear en Configuración de administración antes de sincronizar.",
          failure: "No pudimos sincronizar este estado desde Linear.",
          success: "Estado de la sugerencia sincronizado.",
        },
        table: {
          actions: "Acciones",
          category: "Categoría",
          status: "Estado",
          submitted: "Enviada",
          submitter: "Remitente",
          title: "Título",
          updated: "Actualizada",
          votes: "Votos",
        },
        sort: {
          ascending: "Ordenar {column} de forma ascendente",
          descending: "Ordenar {column} de forma descendente",
          remove: "Quitar orden por {column}",
        },
        requests: {
          title: "Solicitudes de sugerencias",
          empty: "No hay solicitudes pendientes.",
          error: "No pudimos cargar las solicitudes pendientes.",
          loading: "Cargando solicitudes pendientes…",
          approve: "Aprobar",
          saveAndApprove: "Guardar y aprobar",
          deny: "Rechazar",
          categoryRequired: "Selecciona una categoría antes de aprobar.",
          approved: "Solicitud aprobada.",
          denied: "Solicitud rechazada.",
          detailsOpen: "Administrar {title}",
          detailsTitle: "Administrar solicitud",
          merge: "Combinar solicitud",
          mergeTargetLabel: "Combinar con",
          mergeTargetPlaceholder: "Selecciona una solicitud activa",
          merged: "Solicitud combinada.",
          planRecoveryRequired:
            "Recupera el intento de planificación de Linear sin terminar antes de rechazar esta solicitud.",
          updated: "Solicitud actualizada.",
          actionFailed: "No pudimos actualizar esta solicitud.",
          previousPage: "Página anterior",
          nextPage: "Página siguiente",
        },
        active: {
          empty: "No hay sugerencias planificadas.",
          error: "No pudimos cargar las sugerencias planificadas.",
          loading: "Cargando sugerencias planificadas…",
          nextPage: "Página siguiente",
          previousPage: "Página anterior",
          searchLabel: "Buscar sugerencias planificadas",
          searchPlaceholder: "Buscar solicitudes planificadas",
          title: "Planificadas",
        },
        archive: {
          allStatuses: "Todos los estados",
          empty: "El archivo de sugerencias está vacío.",
          error: "No pudimos cargar el archivo de sugerencias.",
          loading: "Cargando el archivo de sugerencias…",
          nextPage: "Página siguiente",
          noResults: "Ninguna sugerencia archivada coincide con estos filtros.",
          previousPage: "Página anterior",
          searchLabel: "Buscar sugerencias archivadas",
          searchPlaceholder: "Buscar solicitudes archivadas",
          statusLabel: "Estado",
          title: "Archivo de sugerencias",
        },
      },
      status: {
        canceled: "Cancelada",
        completed: "Completada",
        denied: "Rechazada",
        inProgress: "En curso",
        merged: "Combinada",
        pending: "Pendiente",
        planned: "Planificada",
        requested: "Solicitada",
      },
      vote: {
        add: "Votar",
        failure: "No pudimos actualizar tu voto.",
        permanent: "Tu voto de envío es permanente.",
        remove: "Quitar voto",
      },
      category: {
        productType: "Tipo de producto",
        feature: "Funcionalidad",
        improvement: "Mejora",
        bug: "Error",
        unset: "Sin definir",
      },
      metadata: {
        submittedOn: "Enviada el {date}",
        submittedBy: "Enviada por {submitter}",
        votes: "{count} votos",
      },
      notification: {
        completed: "Completada",
        description:
          "Revisa la actividad de sugerencias enviadas y completadas.",
        empty: "No hay notificaciones de sugerencias.",
        submitted: "Enviada",
        title: "Notificaciones de sugerencias",
      },
    },
    footer: {
      discordNewTab: "Discord (se abre en una pestaña nueva)",
      tagline: "Hecho por fans de EDC para fans de EDC",
      xNewTab: "X (se abre en una pestaña nueva)",
    },
    help: {
      comingSoon: "Próximamente.",
      contact: "Contacto",
      dateModified: "Fecha de modificación",
      datePublished: "Fecha",
      developmentCallout: "Esta página todavía está en desarrollo.",
      topics: "Temas de ayuda",
    },
    markdownEditor: {
      mode: {
        visual: "",
        source: "",
      },
      toolbar: {
        heading1: "",
        heading2: "",
        heading3: "",
        bold: "",
        italic: "",
        strikethrough: "",
        link: "",
        unorderedList: "",
        orderedList: "",
        table: "",
        horizontalRule: "",
        blockquote: "",
      },
      link: {
        text: "",
        url: "",
        insert: "",
        update: "",
        remove: "",
        invalidUrl: "",
      },
      status: {
        loading: "",
        fallback: "",
      },
      count: {
        characters: {
          normal: "",
          warning: "",
          limitReached: "",
          overLimit: "",
        },
        words: {
          normal: "",
          warning: "",
          limitReached: "",
          overLimit: "",
        },
      },
    },
    materials: {
      specific: {
        title: "Aleaciones y grados",
        add: "Agregar aleación o grado",
        edit: "Editar aleación o grado",
        name: "Nombre de la aleación o grado",
        empty: "No se han agregado aleaciones ni grados.",
        select: "Selecciona una aleación o grado",
        optional: "Aleación o grado (opcional)",
        general: "Solo material general",
        help: "Elige una aleación o grado para este material, o conserva el material general.",
        noProducts: "Aún no hay productos que usen esta aleación o grado.",
        noCollectionItems:
          "Aún no hay artículos de colección que usen esta aleación o grado.",
        noImages: "No se han agregado imágenes para esta aleación o grado.",
      },
      slug: {
        help: "Cambiar el nombre conserva el slug actual. Selecciona Actualizar slug para cambiar la URL.",
        update: "Actualizar slug",
        preview: "Nueva URL: {url}",
        confirmation:
          "¿Cambiar {oldUrl} a {newUrl}? La URL anterior dejará de funcionar.",
        affected: "URL de materiales anidadas afectadas: {count}",
      },
      admin: {
        addTitle: "Agregar material",
        created: "Se agregó el material.",
        description: "Agrega y edita los detalles e imágenes de materiales.",
        editTitle: "Editar material",
        empty: "No se encontraron materiales.",
        saved: "Se guardó el material.",
        slugHelp: "El slug es permanente y no se puede cambiar.",
        title: "Materiales",
      },
      count: {
        collectionItems: "Artículos de colección: {count}",
        products: "Productos: {count}",
      },
      detail: {
        collectionItems: "Artículos de colección",
        collectionItemsPagination: "Páginas de artículos de colección",
        noCollectionItems:
          "Aún no hay artículos de colección que usen este material.",
        noProducts: "Aún no hay productos que usen este material.",
        products: "Productos",
        productsPagination: "Páginas de productos",
      },
      directory: {
        description:
          "Explora los materiales utilizados por productos y colecciones.",
        empty: "Aún no hay materiales disponibles.",
        other: "Otros",
        popular: "Materiales populares",
        tableOfContents: "Materiales de la A a la Z",
        title: "Materiales",
      },
      image: {
        alt: "Imagen de {name}",
        scope: "Ámbito de la imagen",
        generalScope: "General",
        specificScope: "Aleación o grado",
        move: "Mover imagen",
        moveConfirmation: "¿Mover esta imagen a {scope}?",
        moved: "Se movió la imagen.",
        archiveConfirmation: "¿Quieres archivar esta imagen del material?",
        empty: "No se han agregado imágenes.",
        placeholder: "No hay imagen disponible para {name}",
        restore: "Restaurar imagen",
        restoreConfirmation: "¿Quieres restaurar esta imagen del material?",
        uploadFailed:
          "Se guardó el material, pero no se pudieron subir sus imágenes. Inténtalo de nuevo desde Editar material.",
        uploadHelp:
          "Elige hasta {maxImages} imágenes. Cada imagen puede pesar hasta {maxFileSize}; todos los archivos de esta carga pueden pesar hasta {maxSessionSize} en total.",
      },
      validation: {
        duplicateImage: "Esta imagen ya se agregó.",
        invalidSpecific:
          "Elige una aleación o grado que pertenezca a este material.",
        duplicateSpecific:
          "Este nombre de aleación o grado ya existe para este material.",
        duplicateAssignment:
          "Esta combinación de material y aleación o grado ya está seleccionada.",
        parentNameConflict:
          "Una aleación o grado no puede tener el mismo nombre que su material general.",
        slugCollision: "Este slug ya está en uso.",
        duplicateAtDestination:
          "Esta imagen ya existe en el ámbito de destino.",
        immutableParent:
          "No se puede cambiar el material general de una aleación o grado.",
      },
    },
    makers: {
      collectionItems: "Artículos de colección",
      collectionItemsPagination: "Artículos de colección del fabricante",
      collectionItemCount: "Artículos de colección: {count}",
      contactAndLinks: "Contacto y enlaces",
      detailDescription:
        "Explora productos y artículos de colección públicos de {name}.",
      directoryDescription:
        "Explora todos los fabricantes representados en el catálogo de Pocket Trash.",
      empty: "No se encontraron fabricantes.",
      imageAlt: "Imagen del fabricante {name}",
      imageCount: "Imágenes: {count}",
      linkKind: {
        bluesky: "Bluesky",
        discord: "Discord",
        etsy: "Etsy",
        facebook: "Facebook",
        instagram: "Instagram",
        kickstarter: "Kickstarter",
        linkedin: "LinkedIn",
        other: "Otro enlace",
        patreon: "Patreon",
        pinterest: "Pinterest",
        reddit: "Reddit",
        threads: "Threads",
        tiktok: "TikTok",
        website: "Sitio web",
        x: "X (Twitter)",
        youtube: "YouTube",
      },
      location: "Ubicación: {address}",
      logoAlt: "Logotipo de {name}",
      map: {
        attribution: "Ubicaciones © {osmLink} · Mapa: Natural Earth",
        clickToZoom: "Haz clic para acercar",
        controlsLabel: "Controles del mapa",
        description:
          "Fabricantes con una ubicación pública. Acerca el mapa para separar los grupos en fabricantes individuales.",
        emptyFilters: "Ningún fabricante coincide con estos filtros.",
        emptySearch: "Ningún fabricante del mapa coincide con “{query}”.",
        group: "{count} fabricantes",
        groupLabel: "{count} fabricantes: {names}. Acercar.",
        hint: "Arrastra, desplázate o pellizca para mover el mapa y hacer zoom. Con un control del mapa o un fabricante enfocado: las flechas mueven el mapa, + y - hacen zoom, 0 muestra todo y Esc cierra la tarjeta.",
        list: "Fabricantes en el mapa",
        moreNames: "{count} más",
        noneYet: "Todavía no hay fabricantes en el mapa.",
        osmLink: "colaboradores de OpenStreetMap",
        pinLabel: "{name}, {address}",
        regionLabel: "Mapa de fabricantes por ubicación",
        searchAll: "Buscar en todos los fabricantes",
        showAll: "Mostrar todos los fabricantes",
        shown: "Fabricantes mostrados: {count}",
        skipToList: "Saltar a la lista de fabricantes",
        tapAgain: "Toca de nuevo para abrir",
        title: "Mapa de fabricantes",
        typesLabel: "Tipos de producto",
        zoomIn: "Acercar",
        zoomOut: "Alejar",
      },
      noCollectionItems: "Todavía no hay artículos de colección públicos.",
      noProducts: "Todavía no hay productos públicos.",
      other: "Otros",
      phone: "Teléfono",
      popular: "Fabricantes populares",
      products: "Productos",
      productsPagination: "Productos del fabricante",
      productCount: "Productos: {count}",
      productMakerAttribution: "{productType} · {maker}",
      tableOfContents: "Directorio de fabricantes",
      viewMap: "Mapa",
      viewOnMap: "Ver en el mapa",
      visitWebsite: "Visitar el sitio web del fabricante",
    },
    navigation: {
      account: "Cuenta",
      accountMenu: "Menú de cuenta",
      admin: "Administración",
      apiKeys: "Claves de API",
      betaFeatures: "Funciones beta",
      changelog: "Registro de cambios",
      collections: "Colecciones",
      contact: "Contacto",
      help: "Ayuda",
      home: "Inicio",
      language: "Idioma",
      logOut: "Cerrar sesión",
      materials: "Materiales",
      makers: "Fabricantes",
      notifications: "Notificaciones",
      privacy: "Privacidad",
      products: "",
      resources: "",
      selectLanguage: "Seleccionar idioma",
      termsOfService: "Términos del servicio",
      user: "Usuario",
    },
    notifications: {
      title: "Notificaciones",
      description:
        "Mensajes de Pocket Trash sobre tu cuenta, los artículos del catálogo y tus sugerencias.",
      bellLabel: "Notificaciones, sin leer: {count}",
      empty: "No tienes notificaciones.",
      error: "No pudimos cargar tus notificaciones.",
      loading: "Cargando notificaciones…",
      sentAt: "Enviada el {date}",
      unread: "No leída",
      pagination: {
        label: "Páginas de notificaciones",
        nextPage: "Página siguiente",
        previousPage: "Página anterior",
        pageStatus: "Página {page} de {pageCount}",
      },
      toast: {
        one: "Nueva notificación: {title}",
        many: "Notificaciones nuevas: {count}. Ver todas.",
      },
      approval: {
        product: {
          approved: {
            title: "Producto aprobado",
            message: "Tu producto {name} fue aprobado.\n\nMotivo: {reason}",
            messageWithoutReason: "Tu producto {name} fue aprobado.",
          },
          rejected: {
            title: "Producto rechazado",
            message: "Tu producto {name} fue rechazado.\n\nMotivo: {reason}",
          },
          pending: {
            title: "Producto devuelto a revisión",
            message:
              "Tu producto {name} volvió a quedar pendiente de revisión.\n\nMotivo: {reason}",
          },
          declined: {
            title: "Producto rechazado",
            message: "Tu producto {name} fue rechazado.",
            messageWithReason:
              "Tu producto {name} fue rechazado.\n\nMotivo: {reason}",
          },
          unapproved: {
            title: "Aprobación del producto retirada",
            message:
              "Se retiró la aprobación de tu producto {name}.\n\nMotivo: {reason}",
          },
          restored: {
            title: "Aprobación del producto restaurada",
            message: "Se restauró la aprobación de tu producto {name}.",
          },
        },
        collectionItem: {
          approved: {
            title: "Artículo de la colección aprobado",
            message:
              "Tu artículo de la colección {name} fue aprobado.\n\nMotivo: {reason}",
            messageWithoutReason:
              "Tu artículo de la colección {name} fue aprobado.",
          },
          rejected: {
            title: "Artículo de la colección rechazado",
            message:
              "Tu artículo de la colección {name} fue rechazado.\n\nMotivo: {reason}",
          },
          pending: {
            title: "Artículo de la colección devuelto a revisión",
            message:
              "Tu artículo de la colección {name} volvió a quedar pendiente de revisión.\n\nMotivo: {reason}",
          },
          declined: {
            title: "Artículo de la colección rechazado",
            message: "Tu artículo de la colección {name} fue rechazado.",
            messageWithReason:
              "Tu artículo de la colección {name} fue rechazado.\n\nMotivo: {reason}",
          },
          unapproved: {
            title: "Aprobación del artículo de la colección retirada",
            message:
              "Se retiró la aprobación de tu artículo de la colección {name}.\n\nMotivo: {reason}",
          },
          restored: {
            title: "Aprobación del artículo de la colección restaurada",
            message:
              "Se restauró la aprobación de tu artículo de la colección {name}.",
          },
        },
        collection: {
          approved: {
            title: "Colección aprobada",
            message: "Tu colección {name} fue aprobada.",
          },
          declined: {
            title: "Colección rechazada",
            message: "Tu colección {name} fue rechazada.",
            messageWithReason:
              "Tu colección {name} fue rechazada.\n\nMotivo: {reason}",
          },
          unapproved: {
            title: "Aprobación de la colección retirada",
            message:
              "Se retiró la aprobación de tu colección {name}.\n\nMotivo: {reason}",
          },
          restored: {
            title: "Aprobación de la colección restaurada",
            message: "Se restauró la aprobación de tu colección {name}.",
          },
        },
      },
      feedback: {
        approved: {
          title: "Sugerencia aprobada",
          message:
            "Tu solicitud “{title}” fue aprobada y ahora aparece en el tablero de sugerencias.",
        },
        denied: {
          title: "Sugerencia no aceptada",
          message:
            "Tu solicitud “{title}” no fue aceptada, por lo que ya no aparece en tus solicitudes.",
        },
        merged: {
          title: "Sugerencia combinada",
          message:
            "Tu solicitud “{title}” trata la misma idea que una solicitud existente, así que el personal las combinó. Ya no aparece en tus solicitudes.",
        },
        completed: {
          title: "Sugerencia completada",
          message: "Tu solicitud “{title}” está completa. Gracias por la idea.",
        },
      },
      ink: {
        flushReminder: {
          title: "Es hora de enjuagar {pen}",
          message: "{pen} tiene {ink} desde hace {days} días.",
        },
      },
      productSuggestion: {
        approved: {
          title: "Sugerencia de producto aprobada",
          message: "Tus cambios sugeridos a {name} se aplicaron.",
        },
        declined: {
          title: "Sugerencia de producto rechazada",
          message: "Tus cambios sugeridos a {name} fueron rechazados.",
          messageWithReason:
            "Tus cambios sugeridos a {name} fueron rechazados.\n\nMotivo: {reason}",
        },
      },
    },
    locale: {
      enUS: "",
      esMX: "",
    },
    page: {
      apiKeys: {
        note: "Una clave de API actúa como tú. Quien la tenga puede leer, cambiar y eliminar todo lo que tú puedes. Mantenla en secreto y revócala si se filtra.",
        help: "Aprende a usar la API",
      },
      betaFeatures: {
        empty: "No hay funciones beta disponibles.",
      },
      collections: {
        empty: "Las colecciones estarán disponibles más adelante.",
      },
      error: {
        copied: "Copiado",
        copyDetails: "Copiar detalles del error",
        copyFailed: "No se pudo copiar",
        description: "No pudimos cargar esta página. Inténtalo de nuevo.",
        retry: "Reintentar",
        retrying: "Reintentando…",
        returnHome: "Volver al inicio",
        technicalDetails: "Detalles técnicos",
        title: "Algo salió mal",
      },
      notFound: {
        description: "Esta página no existe o ya no está disponible.",
        returnHome: "Volver al inicio",
        returnToArchive: "Volver al archivo",
        title: "No encontrado",
        unavailable: "Página no disponible",
      },
      resources: {
        stub: "",
      },
    },
    profiles: {
      privateUser: "Usuario privado",
    },
    refillCompare: {
      title: "Comparar repuestos",
      description:
        "Compara la longitud, el diámetro, la punta, el tipo de tinta y el material del cuerpo de los repuestos lado a lado.",
      empty: "Elige hasta tres repuestos para comparar.",
      disclaimer:
        "Las medidas provienen de especificaciones publicadas, fotos de productos trazadas y ediciones del catálogo. Revisa tu pluma antes de modificar un repuesto.",
      picker: {
        heading: "Repuestos",
        slot: "Repuesto {number}",
        placeholder: "Busca un repuesto por fabricante, modelo o familia",
        noResults: "Ningún repuesto coincide.",
      },
      overlay: {
        heading: "Contornos",
        align: "Alinear en",
        alignTip: "Punta de escritura",
        alignBack: "Extremo trasero",
        view: "Vista",
        viewWhole: "Repuesto completo",
        viewTip: "Acercamiento de la punta",
        legend: "Leyenda",
        ruler: "Regla en milímetros",
        caption:
          "Escala común, no a tamaño real. Los contornos se dibujan simétricos.",
      },
      legendState: {
        traced: "Contorno trazado",
        schematic: "Esquemático",
        notEnough: "Medidas insuficientes",
        hidden: "Oculto",
      },
      summary: {
        alignedTip: "Contornos alineados en la punta de escritura.",
        alignedBack: "Contornos alineados en el extremo trasero.",
        viewWhole: "Mostrando repuestos completos.",
        viewTip: "Mostrando los primeros 25 mm desde la punta.",
        refill: "{name}: {state}.",
        allHidden: "Todos los repuestos están ocultos.",
      },
      table: {
        caption: "Especificaciones de los repuestos",
        fact: "Especificación",
        photo: "Foto",
        photoAlt: "Foto de {name}",
        noPhoto: "Sin foto",
        model: "Modelo",
        tipSizes: "Tamaños de punta",
        tipStyles: "Estilos de punta",
        note: "Nota",
        unknown: "Desconocido",
        difference: "{value} vs. {reference}",
        differenceHelp:
          "Las diferencias se miden con respecto al primer repuesto.",
      },
      notice: {
        unavailable:
          "Algunos repuestos de este enlace no están disponibles, por lo que se omitieron.",
        referenceChanged:
          "{name} ahora es el primer repuesto. Las diferencias se miden con respecto a él.",
        removed: "Se quitó {name}.",
        interchangeable: "Registrados como intercambiables",
        interchangeablePair:
          "{first} y {second} están en el grupo de compatibilidad {group}.",
        lengthDiffers:
          "{first} y {second}: las longitudes registradas difieren en {value}.",
        barrelDiameterDiffers:
          "{first} y {second}: los diámetros de cuerpo registrados difieren en {value}.",
        tipDiameterDiffers:
          "{first} y {second}: los diámetros de punta registrados difieren en {value}.",
      },
      diagram: {
        heading: "Cómo se miden los repuestos",
        description:
          "La longitud va desde el punto de escritura hasta el extremo trasero, incluido el tapón. El diámetro del cuerpo es el punto más ancho detrás de la sección de la punta. El diámetro de la punta es la sección delantera justo detrás del cono. La longitud de la punta va desde el punto de escritura hasta el escalón que da paso al cuerpo.",
      },
    },
    resources: {
      action: {
        accept: "Aceptar",
        add: "Agregar recurso",
        closeImage: "Cerrar imagen",
        collapseVersion: "Contraer la versión {version}",
        collapseVersionHistory: "Contraer el historial de versiones",
        delete: "Mover a la papelera",
        details: "Detalles",
        download: "Descargar",
        edit: "Editar",
        expandVersion: "Expandir la versión {version}",
        expandVersionHistory: "Expandir el historial de versiones",
        markPrivate: "Marcar como privado",
        nextImage: "Imagen siguiente",
        permanentlyDelete: "Eliminar permanentemente",
        previousImage: "Imagen anterior",
        removeFile: "Quitar archivo",
        restore: "Restaurar",
        retry: "Reintentar",
        saveChanges: "Guardar cambios",
        upload: "Agregar recurso",
        uploadNewVersion: "Subir nueva versión",
      },
      add: {
        title: "Agregar recurso",
      },
      category: {
        all: "Todas las categorías",
        create: "Crear “{category}”",
        filterLabel: "Filtrar por categoría",
        label: "Categorías",
        noResults: "No se encontraron categorías.",
        remove: "Quitar {category}",
        search: "Buscar categorías",
        select: "Selecciona una o más categorías",
        selectedCount: "Categorías seleccionadas: {count}",
      },
      detail: {
        categories: "Categorías",
        currentVersion: "Versión actual",
        downloadCount: "Descargas: {count}",
        fileSize: "Tamaño: {size}",
        fileTypeFallback: "Archivo",
        filename: "Archivo: {filename}",
        imageAlt: "Imagen de {name}",
        noImage: "No hay imagen disponible",
        noPreview: "Sin imagen de vista previa",
        notFound: "Este recurso no está disponible.",
        openImage: "Abrir {name}",
        previewAlt: "Vista previa de {name}",
        sharedBy: "Compartido por",
        totalDownloadCount: "Descargas totales: {count}",
        updatedOn: "Actualizado el {date}",
        uploadedBy: "Subido por {uploader}",
        uploadedOn: "Subido el {date}",
        version: "Versión {version}",
        versionHistory: "Historial de versiones",
        versionUploadedOn: "Versión {version}, subida el {date}",
      },
      directory: {
        description:
          "Explora archivos compartidos por la comunidad de Pocket Trash.",
        empty: "Todavía no se han subido recursos.",
        emptyFiltered:
          "Ningún recurso coincide con estos filtros de categoría.",
        filters: "Filtros de recursos",
        invalidFilter: "Uno o más filtros de categoría no son válidos.",
        loading: "Cargando recursos…",
        searchPlaceholder: "Buscar recursos",
        title: "Recursos",
      },
      error: {
        archiveDownloadFallback:
          "Los archivos siguen disponibles individualmente en la página de detalles del recurso.",
        deleteUnauthorized: "No puedes eliminar este recurso.",
        downloadAccess: "No tienes acceso para descargar este archivo.",
        downloadUnavailable:
          "No se pudo crear un enlace de descarga para {filename}. Inténtalo de nuevo.",
        editFailed: "No pudimos actualizar este recurso. Inténtalo de nuevo.",
        loadDetail: "No pudimos cargar este recurso. Inténtalo de nuevo.",
        loadDirectory: "No pudimos cargar los recursos. Inténtalo de nuevo.",
        loadManagement: "No pudimos cargar tus recursos. Inténtalo de nuevo.",
        permanentDeleteUnauthorized:
          "Solo un administrador puede eliminar este recurso permanentemente.",
        previewAccess: "No tienes acceso a esta imagen de vista previa.",
        previewUnavailable:
          "No se pudo crear un enlace para la imagen de vista previa. Inténtalo de nuevo.",
        resourceNotFound: "Recurso no encontrado.",
        restoreUnauthorized: "No puedes restaurar este recurso.",
        saveFailed: "No pudimos guardar este recurso. Inténtalo de nuevo.",
      },
      management: {
        description: "Administra tus cargas y publica nuevas versiones.",
        editDescription:
          "Actualiza los detalles del recurso sin reemplazar los archivos subidos.",
        editResources: "Editar recursos",
        editTitle: "Editar {name}",
        empty: "Todavía no has subido ningún recurso.",
        metadataOnly:
          "Para reemplazar archivos, sube una nueva versión. Las versiones anteriores seguirán disponibles.",
        title: "Tus recursos",
      },
      moderation: {
        confirmationDescription:
          "¿Quieres retirar {name} de Recursos? La persona que lo subió y los administradores aún podrán verlo.",
        confirmationTitle: "Marcar recurso como privado",
        failure: "No pudimos retirar este recurso. Inténtalo de nuevo.",
        privateBadge: "Retirado",
        privateReason: "Motivo: {reason}",
        privateSince: "Retirado el {date}",
        reasonLabel: "Motivo del retiro",
        reasonPlaceholder: "Explica por qué se debe retirar este recurso",
        reasonRequired: "Se requiere un motivo.",
        success: "{name} ahora está retirado.",
      },
      notification: {
        acceptFailed:
          "No pudimos marcar esta notificación como leída. Inténtalo de nuevo.",
        accepted: "Notificación marcada como leída.",
        categories: "Categorías: {categories}",
        categoryCreated: "Categoría creada",
        categoryName: "Categoría: {name}",
        createdAt: "Creada el {date}",
        description: "Revisa la actividad nueva de recursos y categorías.",
        empty: "No hay notificaciones de recursos.",
        read: "Leída",
        resourceCreated: "Recurso creado",
        resourceName: "Recurso: {name}",
        title: "Notificaciones de recursos",
        unread: "No leída",
        uploader: "Subido por: {uploader}",
      },
      trash: {
        adminEmpty: "No hay recursos en la papelera.",
        adminTitle: "Papelera de recursos",
        deletedBy: "Eliminado por {user}",
        deletedOn: "Eliminado el {date}",
        deletionRoleAdmin: "Eliminado por un administrador",
        deletionRoleOwner: "Eliminado por el propietario",
        description:
          "Restaura recursos o elimínalos permanentemente del almacenamiento.",
        ownerEmpty: "No tienes recursos en la papelera.",
        ownerTitle: "Tu papelera de recursos",
        permanentConfirmationDescription:
          "¿Quieres eliminar {name} permanentemente? Se quitarán todos los archivos subidos, la vista previa, las versiones y el historial de descargas. Esta acción no se puede deshacer.",
        permanentConfirmationTitle: "Eliminar recurso permanentemente",
        permanentFailure:
          "No pudimos eliminar {name} permanentemente. Sigue en la papelera y puedes volver a intentarlo.",
        permanentSuccess: "{name} se eliminó permanentemente.",
        restoreConfirmationDescription:
          "¿Quieres restaurar {name} en Recursos?",
        restoreConfirmationTitle: "Restaurar recurso",
        restoreFailure: "No pudimos restaurar {name}. Inténtalo de nuevo.",
        restoreSuccess: "{name} se restauró.",
        softDeleteConfirmationDescription:
          "¿Quieres mover {name} a la papelera? Ya no aparecerá en Recursos ni estará disponible para descargar.",
        softDeleteConfirmationTitle: "Mover recurso a la papelera",
        softDeleteFailure:
          "No pudimos mover {name} a la papelera. Inténtalo de nuevo.",
        softDeleteSuccess: "{name} se movió a la papelera.",
      },
      upload: {
        browseFiles: "Examinar",
        description:
          "Comparte archivos con la comunidad de Pocket Trash. Todos los campos son obligatorios.",
        descriptionLabel: "Descripción",
        descriptionPlaceholder: "Describe este recurso",
        expired:
          "La carga de {files} tardó demasiado y se detuvo. Inicíala la de nuevo.",
        fileFailure:
          "No se pudo subir {filename}. Vuelve a intentar este archivo.",
        fileHelp:
          "Elige de 1 a {maxFiles} archivos. Cada archivo puede pesar hasta {maxFileSize}; la carga completa puede pesar hasta {maxSessionSize}.",
        fileTypes:
          "Tipos de archivo permitidos: STL, 3MF, STEP, STP, PDF, TXT, ZIP, JPEG, PNG, WebP y AVIF.",
        filesLabel: "Archivos del recurso",
        finalizationFailure:
          "Tus archivos se subieron, pero no se pudo finalizar el recurso. Vuelve a intentarlo para completar la carga.",
        finalizing: "Finalizando tu carga…",
        imagesHelp:
          "Elige de 1 a {maxImages} imágenes. La primera imagen será la portada. Cada imagen puede pesar hasta {maxFileSize}; todos los archivos de esta carga pueden pesar hasta {maxSessionSize} en total.",
        imagesLabel: "Imágenes",
        imageTypes: "Tipos de imagen permitidos: JPEG, PNG, WebP y AVIF.",
        nameLabel: "Nombre",
        namePlaceholder: "Nombre del recurso",
        newVersionTitle: "Subir una nueva versión de {name}",
        previewHelp:
          "Imagen opcional que se muestra en las tarjetas y los detalles del recurso.",
        previewLabel: "Imagen de vista previa",
        previewTypes:
          "Tipos de vista previa permitidos: JPEG, PNG, WebP y AVIF.",
        progress: "Subiendo {filename}: {percent}%",
        retryFile: "Reintentar {filename}",
        sessionFailure:
          "No pudimos iniciar la carga de {files}. Inténtalo de nuevo.",
        success: "Se agregó tu recurso.",
        title: "Agregar recurso",
        versionSuccess: "La versión {version} se subió.",
      },
      validation: {
        duplicateFilename: "Quita el nombre de archivo duplicado {filename}.",
        fileTooLarge: "{filename} debe pesar {maxSize} o menos.",
        imageInvalidType:
          "No se puede subir {files}. Solo se permiten imágenes JPEG, PNG, WebP y AVIF.",
        imageTooLarge:
          "No se puede subir {files}. Cada imagen puede pesar hasta {maxSize}.",
        invalidFileType: "El tipo de archivo de {filename} no está permitido.",
        previewInvalidType:
          "Elige un tipo de imagen de vista previa compatible.",
        previewTooLarge:
          "La imagen de vista previa debe pesar {maxSize} o menos.",
        requiredCategory: "Selecciona al menos una categoría.",
        requiredDescription: "Escribe una descripción.",
        requiredFile: "Elige al menos un archivo de recurso.",
        requiredImage: "Elige al menos una imagen.",
        requiredName: "Escribe un nombre para el recurso.",
        sessionTooLarge: "La carga completa debe pesar {maxSize} o menos.",
        tooManyFiles: "Elige como máximo {maxFiles} archivos de recurso.",
        tooManyImages: "Elige como máximo {maxImages} imágenes.",
        unsafeFilename: "Cambia el nombre de {filename} antes de subirlo.",
      },
      visibility: {
        adminPrivateTooltip:
          "Un administrador marcó este recurso como privado. Solo un administrador puede hacerlo público.",
        private: "Privado",
        public: "Público",
      },
    },
    settings: {
      about: "",
      aboutDescription: "",
      currency: "Moneda",
      dark: "Oscuro",
      dimensionUnits: "Unidades de dimensiones",
      dimensions: "Dimensiones",
      displayCurrency: "Moneda predeterminada para nuevos precios",
      displayPreferences: "Preferencias de visualización para el archivo.",
      displayPreferencesMachinedPens:
        "Preferencias de visualización para el archivo de plumas maquinadas.",
      grams: "Gramos",
      inches: "Pulgadas",
      inkFlushReminderDays: "{days} días",
      inkFlushReminderDescription:
        "Recibe una notificación cuando una pluma lleve este tiempo con la misma tinta.",
      inkFlushReminderLabel: "Recordarme enjuagar las plumas entintadas",
      inkFlushReminderOff: "Desactivado",
      imperial: "",
      language: "Idioma",
      light: "Claro",
      measurementSystem: "",
      measurementSystemLabel: "",
      metric: "",
      millimeters: "Milímetros",
      profileVisibilityDescription:
        "Los perfiles privados no aparecen en la búsqueda de personas ni se pueden consultar en las páginas de perfil. En tu contenido público se muestra “Usuario privado” en lugar de tu nombre de usuario y avatar; los títulos y las descripciones del contenido no cambian.",
      profileVisibilityLabel: "Visibilidad del perfil",
      publicCurrentlyInkedDescription:
        "Muestra tus plumas entintadas y sus tintas en tu perfil público. Solo aparecen las plumas públicas con detalles públicos, y las notas siguen siendo privadas.",
      publicCurrentlyInkedLabel: "Publicar plumas entintadas actualmente",
      publicTrendsDescription:
        "Comparte una página que contiene solo tus colecciones públicas y artículos públicos aprobados. Las tendencias permanecen privadas hasta que actives esta opción.",
      publicTrendsLabel: "Publicar tendencias",
      publicTrendsProfileRequirement:
        "Las tendencias solo son visibles mientras tu perfil sea público. La opción que elijas para Publicar tendencias se conserva mientras tu perfil sea privado.",
      settings: "Ajustes",
      system: "Sistema",
      theme: "Tema",
      weight: "Peso",
      weightUnits: "Unidades de peso",
      ounces: "Onzas",
    },
    sidebar: {
      adminMenu: "Menú de administración",
      close: "Cerrar barra lateral",
      description: "Muestra la barra lateral móvil.",
      profile: "Perfil",
      sidebar: "Barra lateral",
      toggle: "Alternar barra lateral",
    },
    status: {
      disabled: "Desactivada",
      enabled: "Activada",
      failedToLoad: "No se pudo cargar.",
    },
    storage: {
      sizeMiB: "{value} MiB",
    },
    upload: {
      alreadyUploading:
        "Ya hay una carga en curso en otra ventana o pestaña: {files}. Espera a que termine y vuelve a intentarlo.",
      finalizationFailure:
        "No pudimos terminar de guardar {files}. Inténtalo de nuevo.",
      imageTooManyPixels:
        "No se puede subir {files}. Las imágenes pueden tener hasta {maxPixels} megapíxeles.",
      imageUnreadable:
        "No se puede subir {files}. El contenido debe ser una imagen JPEG, PNG, WebP o AVIF, sin importar lo que diga el nombre del archivo. Vuelve a guardar en uno de esos formatos.",
      rateLimited:
        "Iniciaste muchas cargas en el último minuto. Espera un minuto y vuelve a subir {files}.",
      saveFailed: "No pudimos subir {files}. Inténtalo de nuevo.",
      signedOut:
        "Tu sesión expiró. Inicia sesión de nuevo y luego sube {files}.",
    },
  },
  clerk: {
    apiKeys: {
      action__add: "Agregar nueva clave",
      action__search: "Buscar claves",
      copySecret: {
        formButtonPrimary__copyAndClose: "Copiar y cerrar",
        formHint:
          "Por razones de seguridad, no podrás verla de nuevo más tarde.",
        formTitle: 'Copia ahora tu clave de API "{{name}}"',
      },
      createdAndExpirationStatus__expiresOn:
        "Creada el {{ createdDate | shortDate('es-MX') }} • Vence el {{ expiresDate | longDate('es-MX') }}",
      createdAndExpirationStatus__never:
        "Creada el {{ createdDate | shortDate('es-MX') }} • Nunca vence",
      detailsTitle__emptyRow: "No se encontraron claves de API",
      formButtonPrimary__add: "Crear clave",
      formFieldCaption__expiration__expiresOn: "Vence el {{ date }}",
      formFieldCaption__expiration__never: "Esta clave nunca vencerá",
      formFieldOption__expiration__180d: "180 días",
      formFieldOption__expiration__1d: "1 día",
      formFieldOption__expiration__1y: "1 año",
      formFieldOption__expiration__30d: "30 días",
      formFieldOption__expiration__60d: "60 días",
      formFieldOption__expiration__7d: "7 días",
      formFieldOption__expiration__90d: "90 días",
      formFieldOption__expiration__never: "Nunca",
      formHint:
        "Escribe un nombre para generar una nueva clave. Podrás revocarla en cualquier momento.",
      formTitle: "Agregar nueva clave de API",
      lastUsed__days: "hace {{days}} d",
      lastUsed__hours: "hace {{hours}} h",
      lastUsed__minutes: "hace {{minutes}} min",
      lastUsed__months: "hace {{months}} mes(es)",
      lastUsed__seconds: "hace {{seconds}} s",
      lastUsed__years: "hace {{years}} año(s)",
      menuAction__revoke: "Revocar clave",
      revokeConfirmation: {
        confirmationText: "Revocar",
        formButtonPrimary__revoke: "Revocar clave",
        formHint: "¿Seguro que quieres revocar esta clave secreta?",
        formTitle: '¿Revocar la clave secreta "{{apiKeyName}}"?',
        inputLabel: 'Escribe "Revocar" para confirmar',
      },
      tableHeader__actions: "Acciones",
      tableHeader__lastUsed: "Último uso",
      tableHeader__name: "Nombre",
    },
    userProfile: {
      apiKeysPage: {
        title: "Claves de API",
      },
    },
  },
} satisfies LocalizationResource;
