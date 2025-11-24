const quizData = [
  {
    "questionNumber": 1,
    "question": "¿Qué significan las siglas **PSC** en el contexto de eIDAS?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "Prestador de Servicios de Confianza",
        "isCorrect": true,
        "rationale": "El PSC (Prestador de Servicios de Confianza) es el término en español para un Trust Service Provider que ha sido calificado bajo el Reglamento eIDAS."
      },
      {
        "text": "Proveedor de Servicios Criptográficos",
        "isCorrect": false,
        "rationale": "El Proveedor de Servicios Criptográficos se abrevia como CSP, una entidad diferente que se enfoca en el suministro de servicios de cifrado."
      },
      {
        "text": "Punto de Sellado de Certificados",
        "isCorrect": false,
        "rationale": "Este no es un término estándar en el glosario, aunque un TSP/PSC realiza funciones de sellado (TSA)."
      },
      {
        "text": "Prestador de Servicio Cualificado",
        "isCorrect": false,
        "rationale": "Aunque 'Cualificado' es un descriptor clave, la sigla completa es Prestador de Servicios de Confianza."
      }
    ],
    "hint": "Se refiere a la entidad que ofrece servicios de confianza cualificados bajo el Reglamento eIDAS."
  },
  {
    "questionNumber": 2,
    "question": "¿Qué término se utiliza para la firma electrónica que, además de cumplir los requisitos avanzados (AdES), ha sido creada por un **QSCD** y se basa en un **QC**?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "AdES (Advanced Electronic Signature)",
        "isCorrect": false,
        "rationale": "La AdES es avanzada, pero no necesariamente cumple los criterios de 'cualificada' (QC y QSCD), que le otorgan la máxima validez legal."
      },
      {
        "text": "QSeal (Qualified Electronic Seal)",
        "isCorrect": false,
        "rationale": "QSeal es un sello (para entidades jurídicas), no una firma (para personas físicas o jurídicas). Además, también requiere QC y QSCD, pero es para sellado."
      },
      {
        "text": "QES (Qualified Electronic Signature)",
        "isCorrect": true,
        "rationale": "La QES (Firma Electrónica Cualificada) es la única que tiene el mismo valor legal que una firma manuscrita en toda la UE, requiriendo un Certificado Cualificado (QC) y un Dispositivo Cualificado de Creación de Firma (QSCD)."
      },
      {
        "text": "LTV (Long-Term Validation)",
        "isCorrect": false,
        "rationale": "LTV es un perfil de firma que garantiza la validez a largo plazo, no el tipo de firma en sí."
      }
    ],
    "hint": "Busca la sigla que designa el nivel más alto de seguridad y validez legal de las firmas."
  },
  {
    "questionNumber": 3,
    "question": "¿Cuál es el protocolo que se utiliza para verificar el estado de revocación de un certificado digital en tiempo real?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "CRL",
        "isCorrect": false,
        "rationale": "La CRL (Certificate Revocation List) también comprueba la revocación, pero es una lista estática que se descarga periódicamente, no una verificación en tiempo real (Online)."
      },
      {
        "text": "AIA",
        "isCorrect": false,
        "rationale": "AIA (Authority Information Access) es un campo del certificado que indica dónde obtener más información, incluyendo a menudo el punto OCSP."
      },
      {
        "text": "OCSP",
        "isCorrect": true,
        "rationale": "El Online Certificate Status Protocol (OCSP) permite a las aplicaciones consultar a una autoridad si un certificado está revocado en el momento de la solicitud."
      },
      {
        "text": "CDP",
        "isCorrect": false,
        "rationale": "CDP (CRL Distribution Point) es el punto de distribución para obtener la CRL, no el protocolo de verificación en tiempo real."
      }
    ],
    "hint": "La respuesta incluye la palabra 'Online' para indicar la verificación en vivo."
  },
  {
    "questionNumber": 4,
    "question": "En el contexto de la PKI, ¿qué dispositivo de hardware robusto y a prueba de manipulaciones se utiliza para proteger y gestionar claves criptográficas a gran escala?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "NTP",
        "isCorrect": false,
        "rationale": "NTP (National Trusted Point) es un punto nacional de confianza relacionado con eIDAS, no un módulo físico para claves."
      },
      {
        "text": "HSM",
        "isCorrect": true,
        "rationale": "El Hardware Security Module (HSM) es un dispositivo físico diseñado para asegurar las operaciones criptográficas y el almacenamiento seguro de claves privadas."
      },
      {
        "text": "API",
        "isCorrect": false,
        "rationale": "API (Application Programming Interface) es una interfaz de software, no un dispositivo de hardware."
      },
      {
        "text": "QSCD",
        "isCorrect": false,
        "rationale": "Un QSCD (Qualified Signature Creation Device) es un dispositivo seguro para crear firmas, pero un HSM es el módulo criptográfico de uso más amplio y robusto."
      }
    ],
    "hint": "Es un módulo de seguridad físico (Hardware)."
  },
  {
    "questionNumber": 5,
    "question": "¿Cuál es el significado completo de las siglas **CPS**?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "Certificate Practice Statement",
        "isCorrect": true,
        "rationale": "El CPS (Certification Practice Statement o Declaración de Prácticas de Certificación) es el documento que detalla cómo una Autoridad de Certificación implementa la Política de Certificado (CP)."
      },
      {
        "text": "Certification Policy System",
        "isCorrect": false,
        "rationale": "La 'Política de Certificado' es la CP; el CPS describe las prácticas (Statement) de su implementación."
      },
      {
        "text": "Cryptographic Policy System",
        "isCorrect": false,
        "rationale": "Esta opción mezcla términos; el sistema de gestión es SGSC, y la política es CP."
      },
      {
        "text": "Certificate Practice Standard",
        "isCorrect": false,
        "rationale": "Es una Declaración (Statement) de Prácticas, no un Estándar."
      }
    ],
    "hint": "Describe cómo se llevan a cabo las prácticas de la autoridad certificadora."
  },
  {
    "questionNumber": 6,
    "question": "El marco legal para la identificación electrónica y los servicios de confianza en la UE se conoce comúnmente como eIDAS. ¿Cuál es la designación formal de este reglamento?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "ETSI EN 319 401",
        "isCorrect": false,
        "rationale": "ETSI EN 319 401 es un estándar técnico de ETSI, no el reglamento legal de la UE."
      },
      {
        "text": "Reglamento (UE) 910/2014",
        "isCorrect": true,
        "rationale": "El Reglamento (UE) n.º 910/2014 del Parlamento Europeo y del Consejo es la designación oficial de la legislación conocida como eIDAS."
      },
      {
        "text": "FIPS 140-2/3",
        "isCorrect": false,
        "rationale": "FIPS 140-2/3 es una certificación para módulos criptográficos, no el reglamento eIDAS."
      },
      {
        "text": "ISO 27001",
        "isCorrect": false,
        "rationale": "ISO 27001 es una norma de gestión de seguridad de la información, no el reglamento eIDAS."
      }
    ],
    "hint": "Es una referencia a un reglamento de la Unión Europea."
  },
  {
    "questionNumber": 7,
    "question": "¿Qué listado europeo agrega información sobre los Prestadores de Servicios de Confianza (PSC) cualificados de los Estados Miembros?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "CRL (Certificate Revocation List)",
        "isCorrect": false,
        "rationale": "La CRL lista certificados revocados, no a los Prestadores de Servicios de Confianza cualificados."
      },
      {
        "text": "TSL (Trusted Service List)",
        "isCorrect": true,
        "rationale": "La Trusted Service List (TSL) es una lista pública mantenida por cada Estado miembro que contiene información verificada sobre los PSC cualificados."
      },
      {
        "text": "AIA (Authority Information Access)",
        "isCorrect": false,
        "rationale": "AIA es un campo del certificado, no una lista agregada de todos los PSCs cualificados europeos."
      },
      {
        "text": "CDP (CRL Distribution Point)",
        "isCorrect": false,
        "rationale": "CDP es el punto de distribución para obtener la CRL, no la lista de PSCs cualificados."
      }
    ],
    "hint": "Es una 'lista de confianza' a nivel europeo."
  },
  {
    "questionNumber": 8,
    "question": "¿Cuál de los siguientes formatos de firma electrónica avanzada es específico para ser incrustado en documentos con formato **PDF**?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "CAdES",
        "isCorrect": false,
        "rationale": "CAdES (CMS Advanced Electronic Signature) se utiliza para archivos con formato CMS/PKCS#7."
      },
      {
        "text": "XAdES",
        "isCorrect": false,
        "rationale": "XAdES (XML Advanced Electronic Signature) se utiliza para documentos en formato XML."
      },
      {
        "text": "ASiC",
        "isCorrect": false,
        "rationale": "ASiC (Associated Signature Container) es un contenedor ZIP que contiene archivos y la firma asociada, no es específico de PDF."
      },
      {
        "text": "PAdES",
        "isCorrect": true,
        "rationale": "PAdES (PDF Advanced Electronic Signature) es la especificación de firma electrónica que permite incrustar la firma dentro de documentos en formato PDF."
      }
    ],
    "hint": "La primera letra indica el tipo de documento. Piensa en la extensión de archivo."
  },
  {
    "questionNumber": 9,
    "question": "¿Qué formato o contenedor se utiliza típicamente para almacenar la clave privada de un usuario junto con su certificado digital, a menudo con la extensión **.pfx**?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "PKCS#11",
        "isCorrect": false,
        "rationale": "PKCS#11 es una API estándar para interactuar con dispositivos criptográficos (como HSMs), no un formato de archivo contenedor de claves."
      },
      {
        "text": "CSR",
        "isCorrect": false,
        "rationale": "CSR (Certificate Signing Request) es la solicitud de certificado que contiene la clave pública, pero no la clave privada y el certificado final juntos."
      },
      {
        "text": "PKCS#12 / PFX",
        "isCorrect": true,
        "rationale": "PKCS#12 es el estándar para archivos que contienen claves privadas y certificados en un formato protegido por contraseña, a menudo con la extensión PFX."
      },
      {
        "text": "OID",
        "isCorrect": false,
        "rationale": "OID (Object Identifier) es un identificador numérico, no un formato de archivo contenedor."
      }
    ],
    "hint": "Es uno de los estándares PKCS que incluye la clave privada y se relaciona con el archivo '.pfx'."
  },
  {
    "questionNumber": 10,
    "question": "Dentro de un **Distinguished Name (DN)** de un certificado, ¿qué componente se utiliza típicamente para almacenar el nombre de la persona o entidad a la que se emite el certificado?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "OID",
        "isCorrect": false,
        "rationale": "OID (Object Identifier) es un identificador de objeto que define atributos o políticas específicas."
      },
      {
        "text": "EKU",
        "isCorrect": false,
        "rationale": "EKU (Extended Key Usage) define el propósito para el que se puede usar la clave (ej. firma, cifrado, autenticación TLS)."
      },
      {
        "text": "CN",
        "isCorrect": true,
        "rationale": "El Common Name (CN) es el campo que contiene la información más reconocible del titular del certificado, como el nombre o el dominio."
      },
      {
        "text": "RA",
        "isCorrect": false,
        "rationale": "RA (Registration Authority) es el rol de la entidad que verifica la identidad, no un campo del certificado."
      }
    ],
    "hint": "Se refiere al nombre 'común' o principal."
  },
  {
    "questionNumber": 11,
    "question": "¿Qué rol de la PKI es responsable de verificar y aprobar la identidad de los solicitantes antes de que la CA emita un certificado?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "TSP",
        "isCorrect": false,
        "rationale": "El TSP (Trust Service Provider) es un prestador de servicios de confianza, que puede o no estar calificado, pero no es el rol específico de validación de identidad."
      },
      {
        "text": "TSA",
        "isCorrect": false,
        "rationale": "La TSA (Time Stamping Authority) solo se encarga de proporcionar sellos de tiempo confiables."
      },
      {
        "text": "RA",
        "isCorrect": true,
        "rationale": "La RA (Registration Authority o Autoridad de Registro) es el componente de la PKI que realiza la verificación de identidad y la aprobación de la solicitud en nombre de la CA."
      },
      {
        "text": "CSP",
        "isCorrect": false,
        "rationale": "El CSP (Cryptographic Service Provider) es quien proporciona los servicios criptográficos, no la verificación de identidad."
      }
    ],
    "hint": "Esta autoridad actúa como intermediario para 'registrar' al usuario ante la autoridad de certificación."
  },
  {
    "questionNumber": 12,
    "question": "¿Cuál es la norma **ETSI** que establece los 'Requisitos generales para PSC'?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "ETSI EN 319 411-2",
        "isCorrect": false,
        "rationale": "La ETSI EN 319 411-2 se centra en los requisitos para las Autoridades de Certificación que emiten certificados cualificados."
      },
      {
        "text": "ETSI EN 319 401",
        "isCorrect": true,
        "rationale": "La ETSI EN 319 401 establece los requisitos generales comunes aplicables a todos los Prestadores de Servicios de Confianza (PSC)."
      },
      {
        "text": "ETSI TS 119 312",
        "isCorrect": false,
        "rationale": "La ETSI TS 119 312 se refiere a los algoritmos permitidos, no a los requisitos generales del PSC."
      },
      {
        "text": "ETSI EN 319 521",
        "isCorrect": false,
        "rationale": "La ETSI EN 319 521 se enfoca en los requisitos para los dispositivos de creación de firma (QSCD)."
      }
    ],
    "hint": "Es el estándar fundamental que cubre los aspectos generales de cualquier PSC."
  },
  {
    "questionNumber": 13,
    "question": "¿Qué siglas se utilizan para un documento que detalla el procedimiento operativo interno estandarizado de una organización (ej. cómo se emiten los certificados o se gestiona la revocación)?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "CP",
        "isCorrect": false,
        "rationale": "La CP (Certificate Policy) es la política de alto nivel, no el procedimiento operativo diario detallado."
      },
      {
        "text": "SGSC",
        "isCorrect": false,
        "rationale": "El SGSC (Sistema de Gestión de Servicios Criptográficos) es el sistema, no el documento de procedimiento específico."
      },
      {
        "text": "SOP",
        "isCorrect": true,
        "rationale": "El SOP (Standard Operating Procedure o procedimiento operativo normalizado) es el documento que detalla las instrucciones paso a paso para ejecutar una tarea operativa específica."
      },
      {
        "text": "LCP",
        "isCorrect": false,
        "rationale": "LCP (Layered Certificate Policy) es un tipo de política de certificado, no un procedimiento operativo detallado."
      }
    ],
    "hint": "Se refiere al procedimiento operativo estándar (Standard Operating Procedure)."
  },
  {
    "questionNumber": 14,
    "question": "¿Qué formato de firma avanzada permite agrupar varios documentos y su correspondiente firma dentro de un único contenedor **ZIP**?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "PAdES",
        "isCorrect": false,
        "rationale": "PAdES es para documentos PDF."
      },
      {
        "text": "CAdES",
        "isCorrect": false,
        "rationale": "CAdES es para archivos CMS/PKCS#7, no un contenedor ZIP de múltiples documentos."
      },
      {
        "text": "ASiC",
        "isCorrect": true,
        "rationale": "ASiC (Associated Signature Container) es el formato que utiliza el contenedor ZIP para asociar documentos con sus firmas y evidencias."
      },
      {
        "text": "XAdES",
        "isCorrect": false,
        "rationale": "XAdES es para documentos XML."
      }
    ],
    "hint": "Es un 'contenedor de firma asociada'."
  },
  {
    "questionNumber": 15,
    "question": "En la criptografía de un certificado, ¿qué campo define el propósito o la finalidad específica para la cual se puede utilizar la clave (ej. solo para firma, solo para autenticación TLS)?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "DN",
        "isCorrect": false,
        "rationale": "DN (Distinguished Name) identifica al titular del certificado, no define el uso de la clave."
      },
      {
        "text": "EKU",
        "isCorrect": true,
        "rationale": "EKU (Extended Key Usage) es la extensión que especifica las aplicaciones particulares para las que es válida la clave del certificado, limitando su uso."
      },
      {
        "text": "CN",
        "isCorrect": false,
        "rationale": "CN (Common Name) es el nombre de la entidad o persona, no la restricción de uso."
      },
      {
        "text": "OID",
        "isCorrect": false,
        "rationale": "OID (Object Identifier) identifica un objeto, como una política de certificado o un algoritmo."
      }
    ],
    "hint": "Se refiere al uso **extendido** de la clave."
  },
  {
    "questionNumber": 16,
    "question": "¿Cuál es la certificación que deben cumplir los módulos criptográficos (como los utilizados en un HSM o QSCD) para demostrar que su diseño e implementación cumplen con estándares de seguridad gubernamentales (EE. UU. y Canadá)?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "ISO 27001",
        "isCorrect": false,
        "rationale": "ISO 27001 es una norma de gestión de la seguridad de la información, no una certificación específica para módulos criptográficos de hardware."
      },
      {
        "text": "FIPS 140-2/3",
        "isCorrect": true,
        "rationale": "FIPS 140-2 (y su sucesor 140-3) es el estándar gubernamental de EE. UU. y Canadá para la certificación de módulos criptográficos."
      },
      {
        "text": "WebTrust",
        "isCorrect": false,
        "rationale": "WebTrust es un tipo de auditoría para Autoridades de Certificación públicas globales, no para módulos criptográficos."
      },
      {
        "text": "ETSI EN 319 531",
        "isCorrect": false,
        "rationale": "ETSI EN 319 531 es la norma europea de evaluación de seguridad para QSCDs, diferente del estándar FIPS."
      }
    ],
    "hint": "Esta certificación es emitida por el NIST y es un requisito común en Norteamérica."
  },
  {
    "questionNumber": 17,
    "question": "¿Qué siglas se refieren a la evaluación requerida por el **GDPR/LOPD-GDD** para identificar y minimizar los riesgos de protección de datos de un proyecto o sistema?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "NCA",
        "isCorrect": false,
        "rationale": "NCA (National Competent Authority) es la autoridad supervisora en eIDAS, no la evaluación de riesgos de datos."
      },
      {
        "text": "DPIA",
        "isCorrect": true,
        "rationale": "DPIA (Data Protection Impact Assessment o Evaluación de Impacto de Protección de Datos) es el análisis requerido por el GDPR para proyectos que manejan datos personales con alto riesgo."
      },
      {
        "text": "CPSO",
        "isCorrect": false,
        "rationale": "CPSO (Certification Practice Security Officer) es un rol interno, no la evaluación de impacto."
      },
      {
        "text": "SGAD",
        "isCorrect": false,
        "rationale": "SGAD (Secretaría General de Administración Digital) es el supervisor PSC en España, no la evaluación de impacto."
      }
    ],
    "hint": "Busca las siglas relacionadas con la 'Evaluación de Impacto de Protección de Datos'."
  },
  {
    "questionNumber": 18,
    "question": "En el contexto de la validación a largo plazo de una firma, ¿qué significa el perfil de firma avanzado 'A' en ETSI-XAdES-A / CAdES-A / PAdES-LTA?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "Advanced",
        "isCorrect": false,
        "rationale": "El perfil 'A' (Archival) añade más capas de evidencia que el perfil 'Advanced', que se utiliza en el nombre base (XAdES)."
      },
      {
        "text": "Archival",
        "isCorrect": true,
        "rationale": "El perfil 'A' (Archival o Archivamiento) añade evidencias de validación a largo plazo (LTA) y sellos de tiempo para garantizar la validez futura de la firma."
      },
      {
        "text": "Authority",
        "isCorrect": false,
        "rationale": "Este término no se utiliza para definir el nivel de la firma, sino el rol de la entidad (CA)."
      },
      {
        "text": "AdES",
        "isCorrect": false,
        "rationale": "AdES (Advanced Electronic Signature) se refiere al tipo de firma avanzada, no al perfil de archivado 'A'."
      }
    ],
    "hint": "Se refiere a la necesidad de almacenar las evidencias para su comprobación en el futuro."
  },
  {
    "questionNumber": 19,
    "question": "¿Cuál es la norma de la serie **ETSI EN 319 411** que especifica los requisitos para las Autoridades de Certificación (CA) que **NO** emiten certificados cualificados?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "ETSI EN 319 411-2",
        "isCorrect": false,
        "rationale": "Esta parte se enfoca específicamente en los requisitos para las CAs que emiten certificados CUALIFICADOS (QC)."
      },
      {
        "text": "ETSI EN 319 412",
        "isCorrect": false,
        "rationale": "Esta norma aborda los perfiles y formatos de los certificados, no los requisitos de la CA."
      },
      {
        "text": "ETSI EN 319 401",
        "isCorrect": false,
        "rationale": "Esta norma contiene los requisitos generales aplicables a *todos* los PSCs, no solo a las CA no cualificadas."
      },
      {
        "text": "ETSI EN 319 411-1",
        "isCorrect": true,
        "rationale": "La ETSI EN 319 411-1 establece los requisitos específicos para las Autoridades de Certificación que emiten certificados NO cualificados (incluyendo certificados TLS/SSL)."
      }
    ],
    "hint": "Busca la parte '1' de la norma, que suele abordar lo más general o no calificado."
  },
  {
    "questionNumber": 20,
    "question": "En el contexto de la PKI, ¿qué término se refiere a la asociación de empresas (CA/Browser Forum) que establece los requisitos de auditoría y las políticas técnicas para la emisión de certificados **TLS/SSL públicos**?",
    "imageUrl": null,
    "answerOptions": [
      {
        "text": "CEN",
        "isCorrect": false,
        "rationale": "CEN (Comité Europeo de Normalización) colabora con ETSI, pero no establece los estándares para los certificados TLS públicos del navegador."
      },
      {
        "text": "CABF",
        "isCorrect": true,
        "rationale": "CABF (CA/Browser Forum) es el grupo de estándares industriales que dicta las reglas técnicas y de auditoría que deben seguir las CAs para emitir certificados TLS/SSL que son aceptados por navegadores como Chrome o Firefox."
      },
      {
        "text": "ENISA",
        "isCorrect": false,
        "rationale": "ENISA (Agencia Europea de Ciberseguridad) es la agencia de ciberseguridad, no el foro de estándares de navegadores."
      },
      {
        "text": "WebTrust",
        "isCorrect": false,
        "rationale": "WebTrust es la marca de auditoría de seguridad que se aplica a las CAs, no el nombre del foro que crea los requisitos."
      }
    ],
    "hint": "El nombre hace referencia a la colaboración entre las Autoridades de Certificación y los desarrolladores de navegadores."
  }
];