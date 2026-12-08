/** Spanish strings. Same keys as en.ts. */
const es = {
  common: {
    cancel: 'Cancelar',
    delete: 'Eliminar',
    back: 'Atrás',
    settings: 'Ajustes',
    dismiss: 'Cerrar',
    continue: 'Continuar',
  },

  boot: {
    failedTitle: 'Error al iniciar',
    failedDefault: 'No se pudo inicializar el almacenamiento.',
  },

  noInternet: {
    title: 'Sin conexión a internet',
    body: 'Snippy necesita conexión a internet para funcionar.\nConéctate a una red Wi-Fi o a datos móviles e inténtalo de nuevo.',
    retry: 'Reintentar',
  },

  home: {
    snippetCount_one: '{{count}} fragmento',
    snippetCount_other: '{{count}} fragmentos',
    removeAdsA11y: 'Quitar anuncios',
    searchPlaceholder: 'Buscar fragmentos',
    clearSearch: 'Borrar búsqueda',
    addSnippet: 'Añadir fragmento',
    copied: '"{{title}}" copiado',
    textCopied: 'Texto de "{{title}}" copiado',
    imageCopied: 'Imagen de "{{title}}" copiada',
    copyFailed: 'No se pudo copiar.',
    imageCopyFailed: 'No se pudo copiar la imagen.',
    deleteTitle: 'Eliminar fragmento',
    deleteMessage: '¿Eliminar "{{title}}"? Esta acción no se puede deshacer.',
    deleted: 'Fragmento eliminado.',
    updated: 'Fragmento actualizado.',
    created: 'Fragmento creado.',
    removeAdsTitle: 'Quitar anuncios',
    removeAdsMessage: 'Quita todos los anuncios y usa Snippy sin conexión, para siempre. Pago único.',
    removeAdsMessageWithPrice:
      'Quita todos los anuncios y usa Snippy sin conexión, para siempre, por {{price}}. Pago único.',
  },

  grid: {
    emptyTitle: 'Aún no hay fragmentos',
    emptyBody: 'Toca el botón + para añadir tu primer texto reutilizable.',
  },

  card: {
    image: 'Imagen',
    copyA11y: 'Copiar {{title}}',
    pin: 'Fijar',
    unpin: 'Desfijar',
    edit: 'Editar',
    delete: 'Eliminar',
  },

  copyChoice: {
    fallbackTitle: 'Copiar como…',
    subtitle: 'Elige qué copiar al portapapeles',
    copyText: 'Copiar texto',
    copyTextDesc: 'Copiar solo el texto',
    copyImage: 'Copiar imagen',
    copyImageDesc: 'Copiar solo la imagen',
    share: 'Compartir…',
    shareDesc: 'Enviar el texto y la imagen juntos',
  },

  form: {
    newTitle: 'Nuevo fragmento',
    editTitle: 'Editar fragmento',
    save: 'Guardar',
    create: 'Crear',
    type: 'Tipo',
    typeText: 'Texto',
    typeImage: 'Imagen',
    typeBoth: 'Ambos',
    bothNote:
      'El portapapeles de Android solo puede guardar un tipo de dato a la vez, así que el texto y la imagen no se pueden copiar juntos. Al tocar Copiar, verás la opción <b>Compartir</b>, que envía el texto y la imagen juntos.',
    title: 'Título',
    titlePlaceholder: 'p. ej., Mi firma de correo',
    content: 'Contenido',
    contentPlaceholder: 'Pega o escribe el texto que copias a menudo...',
    image: 'Imagen',
    chooseImage: 'Elegir imagen',
    removeImage: 'Quitar imagen',
    imageSource: 'Elige el origen de la imagen',
    camera: 'Cámara',
    gallery: 'Galería',
    accentColor: 'Color de acento',
    accentColorA11y: 'Color de acento {{color}}',
    category: 'Categoría',
    customCategory: 'Categoría personalizada (opcional)',
    customCategoryPlaceholder: 'O escribe una categoría personalizada',
    preview: 'Vista previa',
    untitled: 'Sin título',
    empty: '(vacío)',
    noImage: 'No se ha elegido ninguna imagen',
    quickShare: 'Apps para compartir rápido',
    quickShareHint: 'Elige hasta 3 apps. Toca este fragmento en el widget de la pantalla de inicio para enviarlo a una de ellas con un solo toque.',
    quickShareNone: 'Ninguna de las apps compatibles está instalada en este teléfono.',
    quickShareMax: 'Puedes elegir hasta 3 apps.',
  },

  categories: {
    General: 'General',
    Work: 'Trabajo',
    Personal: 'Personal',
    Finance: 'Finanzas',
    Medical: 'Salud',
    Legal: 'Legal',
    Travel: 'Viajes',
    Tech: 'Tecnología',
  },

  validation: {
    titleRequired: 'El título es obligatorio.',
    titleTooLong: 'El título debe tener {{max}} caracteres o menos.',
    contentRequired: 'El contenido es obligatorio.',
    contentTooLong: 'El contenido debe tener {{max}} caracteres o menos.',
    imageRequired: 'Elige una imagen.',
    colorInvalid: 'Elige un color válido.',
    categoryTooLong: 'La categoría debe tener {{max}} caracteres o menos.',
  },

  clipboard: {
    notForeground: 'La app no está en primer plano.',
    writeFailed: 'No se pudo escribir en el portapapeles.',
  },

  billing: {
    errProductUnavailable:
      'Quitar anuncios no está disponible en esta copia de Snippy. Instala Snippy desde Google Play e inténtalo de nuevo.',
    errInProgress: 'Ya hay una compra en curso.',
    errNoActivity: 'Abre Snippy e inténtalo de nuevo.',
    errBillingUnavailable:
      'La facturación de Google Play no está disponible. Comprueba que Play Store esté instalada y que hayas iniciado sesión.',
    errGeneric: 'No se pudo conectar con Google Play. Revisa tu conexión e inténtalo de nuevo.',
    purchased: 'Anuncios eliminados. ¡Gracias!',
    alreadyOwned: 'Ya tienes Quitar anuncios. Los anuncios están desactivados.',
    pending: 'Pago pendiente. Los anuncios se quitarán cuando Google Play lo confirme.',
    cancelled: 'Compra cancelada.',
    restored: 'Compra restaurada. Los anuncios están desactivados.',
    noPurchaseFound: 'No se encontró ninguna compra anterior en esta cuenta de Google.',
  },

  settings: {
    title: 'Ajustes',
    adsSection: 'Anuncios',
    adsRemoved: 'Anuncios eliminados',
    adsRemovedSub: 'Disfrutas de una experiencia sin anuncios',
    active: 'Activo',
    removeAds: 'Quitar anuncios',
    removeAdsSub: 'Pago único para no ver anuncios nunca más',
    restore: 'Restaurar compra',
    restoreSub: '¿Ya compraste Quitar anuncios? Recupéralo aquí',
    offline: 'Uso sin conexión',
    offlineSub: 'La app funciona sin conexión a internet',
    internetRequired: 'Requiere internet',
    internetRequiredSub: 'Quita los anuncios para usarla totalmente sin conexión',
    generalSection: 'General',
    language: 'Idioma',
    languageSystem: 'Idioma del sistema',
    languageRestartTitle: 'Reiniciar Snippy',
    languageRestartMessage: 'Snippy se reiniciará para aplicar el idioma.',
    restartNow: 'Reiniciar',
    saveSound: 'Sonido al guardar',
    saveSoundSub: 'Reproduce un sonido breve al guardar un fragmento nuevo',
    securitySection: 'Seguridad',
    appLock: 'Bloqueo de la app',
    appLockSub: 'Pedir huella, rostro o PIN para abrir Snippy',
    appLockUnavailable: 'Primero configura un bloqueo de pantalla en tu teléfono',
    lockAfter: 'Bloquear tras',
    lockImmediately: 'Inmediatamente',
    lockOneMinute: 'Tras 1 minuto',
    lockFiveMinutes: 'Tras 5 minutos',
    lockFifteenMinutes: 'Tras 15 minutos',
    lockOn: 'El bloqueo de la app está activado.',
    lockOff: 'El bloqueo de la app está desactivado.',
    lockSetupFailed: 'No se pudo confirmar que eres tú. El bloqueo sigue desactivado.',
    widgetSection: 'Widget de pantalla de inicio',
    widgetSizes: 'Widgets de varios tamaños',
    widgetSizesSub:
      'Desde una franja de una fila hasta una lista de página completa. Mantén pulsada la pantalla de inicio → "Widgets" → busca "Snippy" para elegir uno.',
    dataSection: 'Datos',
    stored: 'Fragmentos guardados',
    export: 'Exportar todos los fragmentos',
    exportSub: 'Copia todos los fragmentos como JSON al portapapeles',
    exported_one: '{{count}} fragmento copiado como JSON',
    exported_other: '{{count}} fragmentos copiados como JSON',
    clearAll: 'Borrar todos los fragmentos',
    clearAllSub: 'Elimina definitivamente todos los fragmentos',
    noSnippetsToDelete: 'No hay fragmentos que eliminar.',
    clearAllTitle: 'Borrar todos los fragmentos',
    clearAllMessage_one: 'Se eliminará definitivamente {{count}} fragmento. Esta acción no se puede deshacer.',
    clearAllMessage_other:
      'Se eliminarán definitivamente los {{count}} fragmentos. Esta acción no se puede deshacer.',
    deleteAll: 'Eliminar todo',
    allDeleted: 'Se eliminaron todos los fragmentos.',
    aboutSection: 'Acerca de',
    appName: 'Nombre de la app',
    version: 'Versión',
    privacy: 'Política de privacidad',
    privacySub: 'Cómo tratamos tus datos',
    adPrivacy: 'Opciones de privacidad de anuncios',
    adPrivacySub: 'Cambia tu consentimiento de anuncios',
    adPrivacyFailed: 'No se pudieron abrir las opciones de privacidad de anuncios',
  },

  lock: {
    title: 'Snippy está bloqueado',
    body: 'Desbloquea con tu huella, tu rostro o tu PIN.',
    unlock: 'Desbloquear',
    prompt: 'Desbloquear Snippy',
    noScreenLock: 'Tu teléfono ya no tiene bloqueo de pantalla, así que se desactivó el bloqueo de la app.',
  },

  snackbar: {
    dismiss: 'Cerrar',
  },

  widget: {
    empty: 'Aún no hay fragmentos — toca para añadir',
    emptyCompact: 'Aún no hay fragmentos',
    image: 'Imagen',
    copied: '¡Copiado!',
    imageCopied: '¡Imagen copiada!',
    imageCopyFailed: 'No se pudo copiar la imagen',
  },

  nativeCopyChoice: {
    fallbackTitle: 'Copiar como…',
    subtitle: 'Elige qué copiar al portapapeles',
    copyText: 'Copiar texto',
    copyTextDesc: 'Copiar solo el texto',
    copyImage: 'Copiar imagen',
    copyImageDesc: 'Copiar solo la imagen',
    share: 'Compartir…',
    shareDesc: 'Texto + imagen con el menú de compartir',
    cancel: 'Cancelar',
    textCopied: '¡Texto copiado!',
    noImage: 'No hay imagen',
    imageNotFound: 'No se encontró la imagen',
    imageCopied: '¡Imagen copiada!',
    imageCopyFailed: 'No se pudo copiar la imagen',
    shareVia: 'Compartir con',
    shareFailed: 'No se pudo abrir el menú de compartir',
    shareTo: 'Compartir con',
    more: 'Más…',
    captionCopied: 'Texto copiado, pégalo como descripción',
    pasteInApp: 'Texto copiado, pégalo en {app}',
  },

  privacy: {
    title: 'Política de privacidad',
    lastUpdated: 'Última actualización: diciembre de 2026',
    overviewTitle: 'Resumen',
    overviewBody:
      'Snippy ("la App") es un gestor de fragmentos del portapapeles que te permite guardar, organizar y copiar rápidamente textos e imágenes en tu dispositivo Android. Nos comprometemos a proteger tu privacidad. Esta política explica qué datos recopila la App, cómo se usan y cuáles son tus derechos.',
    collectTitle: 'Datos que recopilamos',
    collectBody:
      'Nosotros (el desarrollador) no recopilamos, recibimos ni almacenamos ninguno de tus datos personales.\n\n• Contenido de los fragmentos: los títulos, textos, imágenes, colores y categorías que creas se guardan solo en tu dispositivo.\n• No se necesita cuenta, inicio de sesión ni registro.\n• No usamos herramientas propias de analítica ni de informes de errores.\n\nLa App incluye Google AdMob, un servicio de publicidad de terceros que recopila algunos datos del dispositivo, como se describe en "Publicidad" más abajo.',
    storageTitle: 'Almacenamiento local',
    storageBody:
      'Todos los datos de los fragmentos, incluidas las imágenes que adjuntes, se guardan en el almacenamiento privado de la App en tu dispositivo, al que otras apps no pueden acceder. La App no añade su propio cifrado; tus datos están protegidos por el cifrado integrado de Android y por el bloqueo de pantalla. Los fragmentos se excluyen de las copias de seguridad de Android y se eliminan al desinstalar la App. No guardes contraseñas ni otros datos secretos o sensibles en la App.',
    cameraTitle: 'Cámara y fotos',
    cameraBody:
      'La App accede a la cámara o a la galería de fotos solo cuando decides adjuntar una imagen a un fragmento. La imagen elegida se copia en el almacenamiento privado de la App. Las imágenes nunca se suben a internet.',
    clipboardTitle: 'Acceso al portapapeles',
    clipboardBody:
      'La App escribe en el portapapeles de tu dispositivo solo cuando tocas "Copiar" en un fragmento. La App no lee el portapapeles en segundo plano, no supervisa sus cambios y no accede al contenido del portapapeles de otras apps.',
    widgetTitle: 'Widget de pantalla de inicio',
    widgetBody:
      'Si añades un widget de Snippy, este muestra los títulos y textos de tus fragmentos en la pantalla de inicio, donde cualquiera que vea tu pantalla desbloqueada puede leerlos. Para mostrarlos, la App guarda una copia de tus fragmentos en su almacenamiento privado para el widget. Mientras el bloqueo de la app está activado, el widget solo muestra los títulos. Quita el widget si no quieres que tus fragmentos se vean en la pantalla de inicio.',
    lockTitle: 'Bloqueo de la app',
    lockBody:
      'Si activas el bloqueo de la app, Snippy te pide el desbloqueo con huella, rostro o PIN de tu propio teléfono. Android realiza esta comprobación; Snippy nunca ve ni guarda tu huella, tus datos faciales ni tu PIN. Mientras el bloqueo está activado, los widgets de la pantalla de inicio solo muestran los títulos, y Snippy se oculta en la vista de apps recientes y en las capturas de pantalla.',
    shareTitle: 'Compartir con otras apps',
    shareBody:
      'Cuando eliges apps para compartir rápido en un fragmento, Snippy comprueba cuáles de una lista fija de apps populares (como WhatsApp, Telegram y Gmail) están instaladas, para mostrar sus nombres e iconos. Snippy no puede ver ninguna otra app de tu teléfono, y esta comprobación nunca sale de tu dispositivo. Un fragmento solo se envía a otra app cuando tocas esa app, y desde ese momento se aplica la política de privacidad de dicha app.',
    adsTitle: 'Publicidad',
    adsBody:
      'La App muestra anuncios de banner y de pantalla completa de Google AdMob. Para mostrar y medir los anuncios y prevenir el fraude, AdMob puede recopilar el ID de publicidad de tu dispositivo, tu dirección IP y datos de interacción con la App, como se describe en la política de privacidad de Google (policies.google.com/privacy). La App solo solicita anuncios no personalizados. Puedes restablecer o eliminar tu ID de publicidad en los ajustes de Google de tu dispositivo.',
    purchasesTitle: 'Compras',
    purchasesBody:
      'Puedes comprar "Quitar anuncios", una compra única dentro de la App, a través de Google Play. El pago lo procesa íntegramente Google Play según la política de privacidad de Google; nunca vemos ni guardamos tus datos de pago. La App consulta a Google Play si tu cuenta de Google tiene esta compra para poder desactivar los anuncios y restaurar la compra después de reinstalar. Solo recibimos la información del pedido que Google Play ofrece a todos los desarrolladores, como el ID del pedido, la fecha, el precio y el país.',
    internetTitle: 'Permiso de internet',
    internetBody:
      'La App usa internet para cargar anuncios a través de Google AdMob y para comprobar compras con Google Play. Tus fragmentos nunca se envían por internet.',
    childrenTitle: 'Privacidad de los menores',
    childrenBody:
      'La App no está dirigida a menores de 13 años. No recopilamos de forma consciente información personal de menores.',
    changesTitle: 'Cambios en esta política',
    changesBody:
      'Podemos actualizar esta Política de privacidad ocasionalmente. Cualquier cambio se reflejará en la pantalla de ajustes de la App. Si sigues usando la App después de los cambios, aceptas la política actualizada.',
    contactTitle: 'Contacto',
    contactBody:
      'Si tienes preguntas sobre esta Política de privacidad o sobre tus datos, escríbenos a:\n\nhorizenapps@gmail.com',
  },
};

export default es;
