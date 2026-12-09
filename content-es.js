/* Contenido en español del Centro de Capacitación WHMIS. La estructura debe coincidir con content-en.js. */
window.CONTENT = window.CONTENT || {};
CONTENT.es = {
MODS: {
 basics:{t:"WHMIS y sus derechos",g:"Capacitación básica"},
 pictograms:{t:"Pictogramas de peligro",g:"Capacitación básica"},
 labels:{t:"Etiquetas",g:"Capacitación básica"},
 sds:{t:"Hojas de datos de seguridad",g:"Capacitación básica"},
 handling:{t:"Manejo seguro y emergencias",g:"Capacitación básica"},
 housekeeping:{t:"Limpieza de habitaciones",g:"Su área"},
 maintenance:{t:"Mantenimiento",g:"Su área"},
 kitchen:{t:"Cocina",g:"Su área"},
 laundry:{t:"Lavandería",g:"Su área"},
 workplace:{t:"Mi lugar de trabajo",g:"Herramientas"},
 record:{t:"Constancia de finalización",g:"Herramientas"},
 admin:{t:"Panel de administración",g:"Herramientas"}
},
PIC: {
 flame:{name:"Llama",means:"Peligro de incendio.",classes:"Gases, aerosoles, líquidos y sólidos inflamables; productos autorreactivos y pirofóricos; productos que se autocalientan; productos que desprenden gas inflamable en contacto con agua; peróxidos orgánicos.",ex:"Ambientadores y lubricantes en aerosol, desinfectante de manos con alcohol, propano, diluyente de pintura, gasolina para cortadoras de césped, aceite en aerosol para cocinar.",do:"Manténgalo lejos del calor, de chispas, de llamas piloto y de equipos calientes. Guárdelo en un gabinete para inflamables cuando la SDS lo exija."},
 oxid:{name:"Llama sobre un círculo",means:"Oxidante. Puede causar un incendio o hacer que arda con más fuerza, incluso sin aire.",classes:"Gases, líquidos y sólidos oxidantes.",ex:"Cloro de choque para piscinas (hipoclorito de calcio), algunos blanqueadores y reforzadores de lavandería, peróxido de hidrógeno concentrado.",do:"Guárdelo lejos de combustibles, aceites, solventes y materiales combustibles. Nunca lo mezcle con otros productos químicos. Manténgalo seco y limpio."},
 bomb:{name:"Bomba explotando",means:"Peligro de explosión o de reacción violenta.",classes:"Explosivos; productos autorreactivos; peróxidos orgánicos.",ex:"Poco comunes en hoteles y restaurantes. Algunos endurecedores de resina y adhesivos especiales lo llevan.",do:"Siga la SDS al pie de la letra. Evite el calor, los golpes y la fricción. Pregunte a su supervisor antes de usar un producto que no conozca."},
 corr:{name:"Corrosión",means:"Quema la piel, daña los ojos o corroe los metales.",classes:"Corrosión cutánea; lesiones oculares graves; productos corrosivos para los metales.",ex:"Limpiador de hornos, limpiador de inodoros, destapacaños, detergente para lavavajillas industrial, neutralizador (sour) y álcalis de lavandería, descalcificador, ácido muriático.",do:"Use los guantes y las gafas contra salpicaduras indicados en la sección 8 de la SDS. Sepa dónde está el lavaojos antes de abrir el envase."},
 gas:{name:"Cilindro de gas",means:"Gas a presión. El cilindro puede reventar si se calienta, y algunos gases desplazan el oxígeno o causan quemaduras por frío.",classes:"Gases comprimidos, licuados, refrigerados y disueltos.",ex:"Propano, CO2 para bebidas, refrigerantes, gases de soldadura, aire comprimido.",do:"Mantenga los cilindros de pie, asegurados y con tapa. Muévalos en un carrito. Nunca los use en un espacio mal ventilado."},
 skull:{name:"Calavera y tibias cruzadas",means:"Puede causar la muerte o un envenenamiento grave con una cantidad pequeña, por ingestión, contacto con la piel o inhalación.",classes:"Toxicidad aguda, categorías 1 a 3.",ex:"Algunos pesticidas y raticidas, productos a base de metanol, algunos alguicidas.",do:"Úselo solo si recibió capacitación para ese producto. Use el EPP exacto que indica la SDS. Manténgalo bajo llave y lejos de los alimentos."},
 excl:{name:"Signo de exclamación",means:"Peligro menos grave que de todos modos requiere cuidado.",classes:"Irritación de la piel o los ojos; sensibilizante cutáneo; toxicidad aguda categoría 4; irritación de las vías respiratorias o somnolencia.",ex:"Limpiadores multiusos, limpiavidrios, desinfectantes de amonio cuaternario, desengrasantes, suavizante de telas.",do:"Use guantes, ventile y no suponga que es inofensivo. La exposición repetida puede causar reacciones de tipo alérgico."},
 health:{name:"Peligro para la salud",means:"Daño grave a largo plazo o a los órganos, aunque hoy se sienta bien.",classes:"Carcinogenicidad; mutagenicidad en células germinales; toxicidad para la reproducción; sensibilización respiratoria; toxicidad específica en órganos blanco; peligro por aspiración.",ex:"Gasolina, aguarrás mineral y algunos removedores, espuma aislante en aerosol, algunas pinturas y adhesivos con solventes.",do:"Limite el tiempo de exposición. Use extracción local o aire fresco. Use un respirador solo si está capacitado y le hicieron la prueba de ajuste."},
 bio:{name:"Materiales infecciosos biopeligrosos",means:"Organismos o toxinas que pueden causar enfermedades en personas o animales.",classes:"Materiales infecciosos biopeligrosos.",ex:"Poco comunes en productos de hospitalidad. La sangre y los fluidos corporales en la ropa blanca o en las habitaciones se manejan con prácticas rutinarias, no con etiquetas de productos.",do:"Trate los materiales sucios como infecciosos. Use guantes, evite las salpicaduras e informe de inmediato cualquier exposición."}
},
QUIZ: {
basics:[
 {q:"¿Cuál de estos NO es uno de los tres elementos principales de WHMIS?",o:["Etiquetas","Hojas de datos de seguridad","Educación y capacitación de los trabajadores","Auditoría anual del inventario de productos químicos"],a:3,e:"WHMIS se basa en las etiquetas, las hojas de datos de seguridad y la educación y capacitación de los trabajadores."},
 {q:"¿Cuál de estos es uno de los tres derechos básicos del trabajador según la ley de Ontario?",o:["El derecho a elegir qué productos químicos compra el empleador","El derecho a conocer los peligros del lugar de trabajo","El derecho a un pago extra por manejar productos químicos","El derecho a llevarse las SDS a casa"],a:1,e:"Los tres derechos son saber, participar y rechazar trabajo inseguro."},
 {q:"¿Quién debe asegurarse de que usted reciba educación y capacitación WHMIS sobre los productos de su lugar de trabajo?",o:["Solo el proveedor del producto","Health Canada (Salud Canadá)","Su empleador","Usted, por su cuenta y en su tiempo libre"],a:2,e:"Los empleadores deben dar educación y capacitación general sobre WHMIS que sea específica de los productos y las tareas del lugar de trabajo. Los supervisores ayudan a impartirla."},
 {q:"Encuentra una garrafa sin etiqueta y no sabe qué contiene. ¿Qué hace?",o:["La huele para identificarla","Se detiene, no la usa y avisa a su supervisor","La vierte por el desagüe","La usa solo en trabajos pequeños"],a:1,e:"Un contenido desconocido se trata como peligroso. No lo use ni lo deseche hasta que esté identificado."},
 {q:"¿Quién es responsable de la información de peligros de la etiqueta del proveedor y de la SDS?",o:["El proveedor (fabricante, importador o distribuidor)","El supervisor de limpieza de habitaciones","El trabajador que lo usa","El Comité Mixto de Salud y Seguridad"],a:0,e:"Los proveedores clasifican el producto y proporcionan la etiqueta y la SDS. Los empleadores las mantienen accesibles y capacitan a los trabajadores."}
],
pictograms:[
 {q:"Un producto lleva la llama sobre un círculo. ¿De qué advierte?",o:["Es inflamable","Es un oxidante que puede causar un incendio o hacer que arda con más fuerza","Es un gas comprimido","Es tóxico si se ingiere"],a:1,e:"La llama sobre un círculo significa oxidante. Manténgalo lejos de combustibles, aceites y otros materiales combustibles."},
 {q:"¿Qué pictograma de un limpiador de inodoros advierte que puede quemar la piel y los ojos?",o:["Signo de exclamación","Cilindro de gas","Corrosión","Llama"],a:2,e:"La corrosión abarca las quemaduras en la piel, las lesiones oculares graves y la corrosión de metales."},
 {q:"¿Qué le indica la palabra de advertencia PELIGRO (DANGER) en comparación con ADVERTENCIA (WARNING)?",o:["Nada, son intercambiables","Que el peligro es más grave","Que el producto es inflamable","Que el producto es solo para uso profesional"],a:1,e:"DANGER (peligro) se usa para los peligros más graves y WARNING (advertencia) para los menos graves."},
 {q:"Un limpiador muestra solo el signo de exclamación. ¿Cuál es la suposición más segura?",o:["Que es inofensivo","Que aun así puede irritar, sensibilizar o dañarlo, por lo que debe usar el EPP indicado en la etiqueta","Que solo importa si se ingiere","Que no necesita ventilación"],a:1,e:"El signo de exclamación abarca irritantes, sensibilizantes y algunos productos nocivos si se ingieren. Siga la etiqueta."},
 {q:"¿Qué pictograma llevan los cilindros de CO2 para bebidas y los de propano?",o:["Cilindro de gas","Calavera y tibias cruzadas","Peligro para la salud","Peligro biológico"],a:0,e:"Los gases a presión usan el cilindro de gas. Pueden reventar si se calientan y algunos desplazan el oxígeno."}
],
labels:[
 {q:"¿Qué elementos deben aparecer en una etiqueta del proveedor?",o:["Palabra de advertencia e indicaciones de peligro","Precio y fecha de vencimiento","La dirección del empleador","Su fecha de capacitación"],a:0,e:"Las etiquetas del proveedor llevan el identificador del producto, el identificador del proveedor, los pictogramas, la palabra de advertencia, las indicaciones de peligro, las indicaciones de precaución y cualquier información complementaria."},
 {q:"¿Cuándo necesita una etiqueta del lugar de trabajo?",o:["Solo para envases de más de 4 litros","Cuando llena un envase distinto y no lo va a usar de inmediato","Nunca, si el envase es pequeño","Solo para polvos"],a:1,e:"El producto trasvasado o preparado que no se usa de inmediato necesita una etiqueta del lugar de trabajo. Use la etiqueta que le proporcione su empleador."},
 {q:"¿Qué debe mostrar una etiqueta del lugar de trabajo?",o:["El identificador del producto, la información de manejo seguro y que hay una SDS disponible","Solo el nombre del producto","El teléfono del proveedor y el precio","Un pictograma y nada más"],a:0,e:"Las etiquetas del lugar de trabajo llevan el identificador del producto, la información de manejo seguro y una referencia a la SDS."},
 {q:"La etiqueta del proveedor se está despegando de una garrafa. ¿Cuál es la mejor acción?",o:["Seguir usándola de memoria","Avisar a su supervisor para que reemplace la etiqueta antes de continuar","Escribir un apodo en ella","Usarla más rápido"],a:1,e:"Nunca se debe usar un producto con la etiqueta ausente o ilegible. El empleador debe reponerla."},
 {q:"«Use guantes de protección y protección para los ojos» es qué tipo de indicación?",o:["Una indicación de peligro","Una indicación de precaución","Una palabra de advertencia","Un identificador del proveedor"],a:1,e:"Las indicaciones de peligro dicen cuál es el peligro. Las indicaciones de precaución dicen qué hacer al respecto."}
],
sds:[
 {q:"¿Cuántas secciones tiene una hoja de datos de seguridad de WHMIS 2015?",o:["9","12","16","20"],a:2,e:"Las SDS usan un formato estándar de 16 secciones."},
 {q:"¿Dónde encuentra las medidas de primeros auxilios en una SDS?",o:["Sección 2","Sección 4","Sección 9","Sección 13"],a:1,e:"La sección 4 trata las medidas de primeros auxilios. La sección 2 es la identificación de peligros."},
 {q:"¿Dónde encuentra el EPP y los controles de exposición?",o:["Sección 8","Sección 5","Sección 11","Sección 15"],a:0,e:"La sección 8 trata los controles de exposición y la protección personal."},
 {q:"No encuentra la SDS de un producto que usa. ¿Qué hace?",o:["Usar el producto con cuidado de todos modos","Avisar de inmediato a su supervisor para que se consiga la SDS","Buscarla en un foro y decidir por su cuenta","Preguntar a un compañero qué recuerda"],a:1,e:"Los empleadores deben poner la SDS a disposición de los trabajadores. Informe la falta antes de usar el producto."},
 {q:"¿Qué sección indica de qué debe almacenarse alejado el producto?",o:["Sección 3 (composición)","Sección 7 (manipulación y almacenamiento)","Sección 12 (información ecológica)","Sección 14 (transporte)"],a:1,e:"La sección 7 trata la manipulación y el almacenamiento seguros, incluidos los materiales incompatibles."}
],
handling:[
 {q:"¿Qué control está en la parte superior de la jerarquía de controles (el más eficaz)?",o:["Equipo de protección personal","Capacitación","Eliminar o sustituir el peligro","Letreros de advertencia"],a:2,e:"Primero elimine el peligro o cámbielo por un producto más seguro. El EPP es la última línea de defensa."},
 {q:"Un limpiador salpica en el ojo de un compañero. ¿Cuál es el primer paso?",o:["Limpiarlo con una toalla","Enjuagar en un lavaojos durante al menos 15 minutos y pedir ayuda","Esperar a ver si le arde","Pedirle que se frote el ojo"],a:1,e:"Enjuague de inmediato y siga enjuagando. Busque atención médica y lleve la SDS."},
 {q:"¿Por qué nunca debe mezclar cloro con un limpiador ácido o con amoníaco?",o:["Se desperdicia producto","Puede liberar gas tóxico","Se anula la garantía","Deja marcas"],a:1,e:"El cloro con ácidos libera gas cloro. El cloro con amoníaco libera vapores de cloramina."},
 {q:"Encuentra un derrame de un producto químico desconocido. ¿Cuál es la respuesta correcta?",o:["Limpiarlo rápido con un trapeador","Mantener alejadas a las personas, avisar a su supervisor y limpiar solo si está capacitado y equipado para ese producto","Cubrirlo con toallas de papel y retirarse","Enjuagarlo por el desagüe"],a:1,e:"Los derrames desconocidos requieren identificar el producto, tener la SDS y contar con el EPP correcto antes de limpiar."},
 {q:"¿Cuándo debe usar el EPP indicado para un producto?",o:["Solo cuando lo está observando un supervisor","Cada vez que maneje el producto para la tarea descrita","Solo con envases llenos","Solo si huele algo"],a:1,e:"El EPP funciona solo si se usa siempre y está en buen estado."}
],
housekeeping:[
 {q:"Un atomizador de su carrito no tiene etiqueta. ¿Qué hace?",o:["Lo prueba en una pequeña superficie","No lo usa; lo lleva a su supervisor y lo reemplaza por un atomizador con la etiqueta correcta","Lo rellena con agua","Lo usa solo en baños"],a:1,e:"Nunca se usan botellas sin etiqueta. Todo envase secundario necesita una etiqueta del lugar de trabajo."},
 {q:"Una habitación tiene manchas fuertes en el inodoro. Un compañero sugiere agregar cloro al limpiador de inodoros. ¿Qué le dice?",o:["Buena idea, funciona más rápido","No. Mezclarlos puede liberar gas cloro","Solo si la ventana está abierta","Solo con el ventilador apagado"],a:1,e:"Nunca mezcle limpiadores. Use un producto a la vez y enjuague entre productos si la etiqueta lo permite."},
 {q:"Está llenando una botella con un concentrado en la estación de dilución. ¿Qué debe usar?",o:["Nada, está diluido","Los guantes y las gafas contra salpicaduras de la sección 8 de la SDS, porque el concentrado es más peligroso","Solo una mascarilla","Zapatos abiertos para mayor comodidad"],a:1,e:"Los concentrados pueden ser corrosivos aunque el producto diluido sea suave."},
 {q:"Encuentra una aguja usada entre el colchón y la cabecera. ¿Es un asunto de WHMIS?",o:["Sí, se usa la etiqueta del producto","No, es un peligro de objetos punzocortantes; no la toque con la mano y siga el procedimiento para objetos punzocortantes","Sí, se tira a la basura","No, se ignora"],a:1,e:"WHMIS cubre los productos peligrosos. Los objetos punzocortantes siguen su procedimiento de riesgos biológicos y objetos punzocortantes."},
 {q:"¿Dónde debe estar el carrito de productos químicos cuando entra a una habitación?",o:["Sin vigilancia en el pasillo, con los productos a la vista","En un lugar donde pueda verlo, con los productos cerrados y fuera del alcance de huéspedes y niños","Dentro del baño con la puerta cerrada","Sobre la cama del huésped"],a:1,e:"Mantenga el carrito bajo control y los envases cerrados para que nadie más pueda alcanzar los productos."}
],
maintenance:[
 {q:"¿Qué par NUNCA debe almacenarse junto?",o:["Cloro para piscinas (oxidante) y ácido muriático","Dos latas de la misma pintura","Dos cajas de bombillas","Guantes y gafas"],a:0,e:"El cloro para piscinas con ácido libera gas cloro. Almacene los ácidos y los oxidantes en áreas separadas."},
 {q:"Está diluyendo un ácido corrosivo. ¿Cuál es el orden correcto?",o:["Agregar agua al ácido","Agregar el ácido lentamente al agua","Agregar ambos al mismo tiempo","Diluir solo en un balde cerrado"],a:1,e:"Agregue el ácido al agua, nunca el agua al ácido, para evitar salpicaduras violentas y calor."},
 {q:"Hay un cilindro de propano en el taller. ¿Cómo debe mantenerse?",o:["Acostado cerca del calentador","De pie, asegurado, con tapa y lejos del calor y de fuentes de ignición","Junto al gabinete de pintura","En la esquina de la sala de calderas, sin cadena"],a:1,e:"Asegure los cilindros de pie, con la tapa de la válvula puesta y lejos de fuentes de ignición."},
 {q:"Va a trasvasar gasolina para una cortadora de césped. ¿Qué debe hacer?",o:["Usar cualquier botella de plástico","Usar un bidón de seguridad aprobado con etiqueta del lugar de trabajo y mantener lejos las fuentes de ignición","Verterla cerca de la caldera para mantenerla tibia","Mezclarla con solvente"],a:1,e:"Los líquidos inflamables van en envases aprobados, etiquetados y sin fuentes de ignición cerca."},
 {q:"Un contratista trae un producto al establecimiento. ¿Qué debe hacer?",o:["Nada, es su producto","Pedir su SDS y asegurarse de que su supervisor la tenga","Esconderlo","Llevarlo a la bodega de la cocina"],a:1,e:"Todos en el sitio necesitan información sobre los peligros. Los contratistas deben entregar la SDS de los productos que traen."},
 {q:"Le sobró solvente después de un trabajo. ¿Cuál es la forma más segura de guardarlo?",o:["En una botella de refresco vacía para encontrarlo fácilmente","En su envase original o en uno aprobado y etiquetado, cerrado, en el gabinete para inflamables","Abierto en el taller para que se evapore","Vertido en el desagüe del piso"],a:1,e:"Nunca use envases de comida o bebida. Manténgalo cerrado en el envase original o en uno aprobado y etiquetado, en el área de almacenamiento correcta, y revise la SDS para saber cómo desecharlo."}
],
kitchen:[
 {q:"¿Dónde se pueden almacenar los productos químicos en una cocina?",o:["En un estante sobre la mesa de preparación","En un área separada o en el estante más bajo, lejos de los alimentos y de las superficies en contacto con alimentos","Junto a las especias","Dentro de envases de comida vacíos"],a:1,e:"Los productos químicos nunca deben guardarse encima ni cerca de alimentos, utensilios o empaques."},
 {q:"Necesita sanitizar una superficie de preparación con un sanitizante de amonio cuaternario. ¿Qué debe comprobar?",o:["El color de la solución","La concentración con las tiras reactivas correctas y el tiempo de contacto indicado en la etiqueta","Nada, más es mejor","Si huele fuerte"],a:1,e:"Si es muy débil, no sanitiza. Si es muy fuerte, puede dejar residuos e irritar la piel."},
 {q:"Nota que gotea líquido al piso desde una línea floja de detergente del lavavajillas. ¿Qué hace?",o:["Lo limpia con una toalla y sigue trabajando","Coloca un letrero de piso mojado, mantiene alejadas a las demás personas, lo reporta y deja que una persona capacitada arregle la conexión","Lo reconecta usted mismo con cinta","Lo ignora hasta el final del turno"],a:1,e:"Las fugas de detergente son corrosivas y crean riesgo de resbalones. Señale el área, repórtelo y deje la reparación a una persona capacitada."},
 {q:"La etiqueta del limpiador de hornos muestra PELIGRO (DANGER) y el pictograma de corrosión. ¿Qué EPP debe esperar usar?",o:["Guantes de algodón","Los guantes, las gafas contra salpicaduras y el delantal indicados en la sección 8 de la SDS","Ningún EPP si el horno está frío","Una mascarilla de papel"],a:1,e:"El limpiador de hornos puede causar quemaduras químicas. Siga la etiqueta y la SDS, incluidas las indicaciones de enfriamiento."},
 {q:"Trasvasa desengrasante a un atomizador. ¿Qué debe llevar la botella?",o:["Una carita sonriente dibujada a mano","La etiqueta del lugar de trabajo: nombre del producto, información de manejo seguro y dónde encontrar la SDS","Solo la fecha","Nada, porque lo usará hoy"],a:1,e:"Los envases que no se usan de inmediato necesitan una etiqueta del lugar de trabajo. Nunca reutilice envases de comida."}
],
laundry:[
 {q:"El tubo de cloro del dosificador es del mismo color que el del neutralizador (sour). ¿Qué hace?",o:["Los intercambia, se parecen","Se detiene y llama a su supervisor o al proveedor. Nunca se conectan las líneas al envase equivocado.","Los conecta y luego prueba","Los marca con un bolígrafo"],a:1,e:"Las conexiones equivocadas pueden mezclar cloro con ácido y liberar gas cloro. Las líneas deben tener código de color y estar etiquetadas."},
 {q:"Está cambiando un tambor de detergente concentrado. ¿Qué debe usar?",o:["Nada, es solo jabón","Los guantes, las gafas contra salpicaduras y el delantal indicados en la SDS","Solo un delantal","Sandalias"],a:1,e:"Los detergentes y los álcalis de lavandería suelen ser corrosivos o irritantes cuando están concentrados."},
 {q:"Toallas de cocina empapadas de aceite se amontonan calientes al salir de la secadora. ¿Por qué es un peligro?",o:["Huelen mal","Los textiles empapados de aceite pueden autocalentarse y causar un incendio","Se encogen","Manchan"],a:1,e:"Complete el ciclo de enfriamiento, no deje montones calientes y siga su procedimiento para textiles con aceite."},
 {q:"Está clasificando ropa blanca y nota sangre. ¿Qué hace?",o:["La sacude para revisarla","Se pone guantes, evita sacudirla, la embolsa y sigue las prácticas rutinarias","La lava con las manos descubiertas","La tira en un contenedor abierto"],a:1,e:"Trate toda la ropa blanca sucia como potencialmente infecciosa. Evite salpicaduras y aerosoles."},
 {q:"¿Qué debe hacer si un bulto de ropa blanca mojada le salpica un producto químico en el antebrazo?",o:["Limpiarse con una toalla","Enjuagarse con agua durante al menos 15 minutos, quitarse la ropa contaminada y reportarlo","Esperar","Cubrirse la zona"],a:1,e:"Primero enjuague y luego reporte. Lleve la SDS si necesita atención médica."}
]
},
ROLES: {
housekeeping:{
 title:"Limpieza de habitaciones",
 intro:"El personal de limpieza usa más productos químicos distintos, en más habitaciones, que casi cualquier otra persona del establecimiento. Los riesgos son las salpicaduras en la piel y los ojos al llenar y rociar, los vapores en baños pequeños y las mezclas accidentales.",
 products:[
  ["Limpiadores ácidos para inodoros y baños","Corrosivo. Quema la piel y los ojos.",["corr"],"Guantes y gafas contra salpicaduras. Nunca mezclar con cloro."],
  ["Cloro (blanqueador)","Corrosivo y oxidante.",["corr","oxid"],"Nunca mezclar con amoníaco ni con ácidos. Usar en un cuarto ventilado."],
  ["Desinfectantes (amonio cuaternario)","Irritante para la piel y los ojos. Puede sensibilizar.",["excl"],"Respetar el tiempo de contacto. Guantes. En espacios pequeños, rociar sobre un paño."],
  ["Limpiavidrios y rociadores multiusos","Irritantes. Algunos contienen alcohol (inflamable).",["excl","flame"],"Revisar la etiqueta. Mantener lejos del calor."],
  ["Ambientadores en aerosol","Inflamables y a presión.",["flame","gas"],"Mantener lejos del calor y de las llamas. No perforar ni quemar la lata."],
  ["Concentrados en las estaciones de dilución","A menudo corrosivos en su concentración original.",["corr"],"Usar el dosificador. Nunca rellenar una botella a mano."]
 ],
 rules:[
  "Lea la etiqueta la primera vez que use cualquier producto y de nuevo cuando cambie el proveedor o el producto.",
  "Use el sistema de dosificación. No vierta concentrado en botellas a menos que esté capacitado y el envase tenga una etiqueta del lugar de trabajo.",
  "Etiquete cada atomizador: nombre del producto, información de manejo seguro y dónde se guarda la SDS.",
  "Rocíe sobre el paño y no al aire cerca de su cara, sobre todo en baños pequeños.",
  "Mantenga el carrito bajo control. Cierre los envases. No lo deje sin vigilancia en un pasillo.",
  "Use guantes que correspondan a la SDS. Cámbielos si se rompen y lávese las manos después de quitárselos.",
  "Reporte a su supervisor los productos sin etiqueta o dejados por huéspedes. No los manipule ni los deseche usted mismo.",
  "Sepa dónde está el lavaojos o punto de enjuague más cercano y dónde se guardan las SDS."
 ],
 never:[["Cloro + limpiador con amoníaco","Los vapores de cloramina irritan los ojos y los pulmones."],["Cloro + ácido para inodoros","Libera gas cloro."],["Cualquier par de productos","Aunque cada uno sea «seguro» por separado. Use uno a la vez."]],
 scen:[["Una botella de su carrito no tiene etiqueta.","Deténgase. No la use. Llévela a su supervisor. Se reemplaza por una botella correctamente etiquetada o se desecha de forma adecuada."],["Un huésped dejó una lata de aerosol y una bolsa de polvo en una habitación.","No los toque con las manos descubiertas. Repórtelo a su supervisor, quien organizará el manejo seguro."],["El cloro le salpica en el ojo.","Vaya directo al lavaojos y enjuague durante al menos 15 minutos. Pida ayuda. Lleve la SDS a la atención médica."]]
},
maintenance:{
 title:"Mantenimiento",
 intro:"El personal de mantenimiento trabaja con la mayor variedad de peligros: productos para piscinas, combustibles, solventes, gases comprimidos, adhesivos y destapacaños. El almacenamiento y la compatibilidad importan tanto como el EPP.",
 products:[
  ["Cloro de choque y cloro para piscinas","Oxidante. Corrosivo. Libera gas cloro si se mezcla con ácidos.",["oxid","corr"],"Almacenar seco, lejos de ácidos y combustibles. Usar una cuchara exclusiva."],
  ["Ácido muriático / reductor de pH","Corrosivo. Los vapores irritan los pulmones.",["corr"],"Agregar el ácido al agua. Nunca mezclar con cloro."],
  ["Pinturas, diluyentes y solventes","Inflamables. Algunos dañan los órganos con exposición repetida.",["flame","health"],"Ventilar. Mantener lejos las fuentes de ignición. Guardar en gabinete."],
  ["Espuma en aerosol y adhesivos","Algunos contienen isocianatos, que sensibilizan las vías respiratorias.",["health","excl"],"Respirador solo si está capacitado y con prueba de ajuste. Revisar la SDS."],
  ["Propano y otros cilindros","Gas a presión. Inflamable.",["gas","flame"],"De pie, asegurados y con tapa. Mover con un carrito."],
  ["Gasolina y combustibles","Inflamables. Cancerígenos con el tiempo.",["flame","health"],"Bidones de seguridad aprobados. Etiquetar cada bidón."],
  ["Destapacaños y descalcificadores","Corrosivos.",["corr"],"Gafas y guantes. Nunca mezclar productos en un desagüe."],
  ["Lubricantes en aerosol","Inflamables y a presión.",["flame","gas"],"Mantener lejos de motores calientes y de llamas."]
 ],
 rules:[
  "Revise las secciones 7 y 10 de la SDS antes de almacenar un producto. Mantenga los ácidos, los oxidantes y los inflamables en áreas separadas.",
  "Use envases aprobados para los líquidos inflamables y etiquételos con una etiqueta del lugar de trabajo.",
  "Asegure los cilindros de gas de pie con una cadena o un soporte y con la tapa de la válvula puesta.",
  "Agregue el ácido al agua. Nunca agregue agua al ácido.",
  "Use una cuchara o una herramienta de medición exclusiva para cada producto de piscina. Nunca premezcle productos distintos en un mismo balde.",
  "Ponga los trapos con aceite en un bote metálico cerrado. Pueden calentarse y encenderse.",
  "Un respirador requiere capacitación, una prueba de ajuste y el cartucho correcto. Una mascarilla contra el polvo no basta para los vapores.",
  "Pida a los contratistas la SDS de los productos que traen. Dígales dónde están las suyas.",
  "Antes de empezar a trabajar, sepa dónde está el kit para derrames y cuáles son los pasos para aislar una fuga."
 ],
 never:[["Cloro para piscinas + ácido muriático","Liberación de gas cloro. Almacenar en áreas separadas."],["Oxidante + combustible o aceite","Riesgo de incendio, incluso sin llama."],["Dos destapacaños","Reacción violenta, calor y vapores tóxicos."]],
 scen:[["Un balde de producto para piscinas está mojado y burbujea.","Salga del área. No agregue más producto. Mantenga alejadas a las demás personas y repórtelo. Una reacción puede estar liberando gas."],["Necesita mover un cilindro de propano por el estacionamiento.","Use un carrito para cilindros. Mantenga la válvula cerrada y con tapa, y asegúrelo de pie en el vehículo."],["El cuarto de máquinas huele a solvente.","No encienda interruptores ni equipos. Ventile si es seguro, salga y reporte. Consulte la SDS para obtener indicaciones."]]
},
kitchen:{
 title:"Cocina",
 intro:"Las cocinas combinan equipos calientes, pisos mojados y limpiadores fuertes. WHMIS cubre los productos químicos. Las reglas de inocuidad alimentaria cubren la contaminación. Usted necesita ambas.",
 products:[
  ["Limpiador de hornos y planchas","Corrosivo. Quema la piel y los ojos.",["corr"],"Guantes, gafas y delantal. Seguir las indicaciones de enfriamiento."],
  ["Detergente para lavavajillas industrial","Corrosivo en concentrado.",["corr"],"Sistema de dosificación cerrado. Revisar las conexiones."],
  ["Abrillantador","Irritante.",["excl"],"Guantes al cambiar los envases."],
  ["Sanitizante (amonio cuaternario o cloro)","Irritante o corrosivo.",["excl","corr"],"Medir la concentración con tiras reactivas. Respetar el tiempo de contacto."],
  ["Desengrasante","Corrosivo o irritante.",["corr","excl"],"Ventilar. Colocar un letrero de piso mojado si se usa en pisos."],
  ["Limpieza por ebullición de la freidora y descalcificador","Corrosivos.",["corr"],"Nunca agregar al aceite caliente, salvo que la etiqueta lo indique."],
  ["CO2 para bebidas","Gas a presión. Desplaza el oxígeno.",["gas"],"Asegurar los cilindros. Conocer la alarma y la ventilación."],
  ["Desinfectante de manos con alcohol","Líquido inflamable.",["flame"],"Mantener lejos del calor y de las parrillas."]
 ],
 rules:[
  "Guarde los productos químicos en un área exclusiva o en el estante más bajo, lejos de alimentos, utensilios, artículos de papel y superficies en contacto con alimentos.",
  "Nunca ponga comida en un envase de productos químicos ni productos químicos en un envase de comida.",
  "Etiquete cada atomizador con la etiqueta del lugar de trabajo. Use la botella correcta para cada producto.",
  "Mida la concentración del sanitizante cada vez que lo prepare, con las tiras del proveedor.",
  "Use gafas contra salpicaduras al verter concentrados y guantes en toda tarea de limpieza.",
  "Nunca mezcle cloro con otros limpiadores. Enjuague la superficie entre productos distintos.",
  "Rocíe los aerosoles lejos de llamas y parrillas calientes. Apague el equipo si la etiqueta lo indica.",
  "Si usa CO2, trate la cámara frigorífica como un espacio cerrado. Conozca la alarma y salga si suena.",
  "Coloque un letrero de piso mojado. Limpie los derrames de inmediato."
 ],
 never:[["Cloro + otros limpiadores","Gas cloro o cloramina."],["Desengrasante + aceite caliente","Reacción violenta y quemaduras."],["Productos químicos sobre alimentos","Una gota puede contaminar la comida y lesionar al personal."]],
 scen:[["Un compañero guardó una garrafa de sanitizante en el estante sobre las tablas de cortar.","Llévela al área de almacenamiento de productos químicos y avise a su supervisor. Verifique que no haya goteado sobre alimentos ni superficies."],["La tira reactiva del sanitizante marca un nivel muy bajo.","No lo use. Prepárelo de nuevo según las instrucciones del proveedor o reemplace el producto. Vuelva a medir."],["Huele a gas en la cámara y la alarma de CO2 está encendida.","Salga, mantenga alejadas a las demás personas, ventile desde afuera si es seguro y llame a su supervisor. No vuelva a entrar hasta que se autorice."]]
},
laundry:{
 title:"Lavandería",
 intro:"La lavandería usa álcalis fuertes, cloro y ácidos, a menudo mediante dosificadores automáticos. La mayoría de los incidentes se deben a conexiones equivocadas, salpicaduras al cambiar los tambores y el manejo de ropa blanca sucia.",
 products:[
  ["Detergentes alcalinos","Corrosivos o irritantes.",["corr","excl"],"Guantes, gafas y delantal al cambiar los tambores."],
  ["Cloro (blanqueador)","Corrosivo y oxidante.",["corr","oxid"],"Nunca mezclar con neutralizador (sour) ni con productos ácidos."],
  ["Blanqueador de oxígeno / reforzador","Oxidante.",["oxid"],"Mantener lejos de aceites y materiales combustibles."],
  ["Neutralizador (sour)","Ácido. Corrosivo.",["corr"],"Mantener las líneas y los envases separados del cloro."],
  ["Suavizante de telas","Irritante.",["excl"],"Guantes. No mezclar con detergente."],
  ["Quitamanchas de óxido y otras manchas","Algunos contienen ácidos fuertes. Revisar la SDS.",["corr","skull"],"Usar solo con capacitación. Siempre con EPP completo."],
  ["Solventes para quitar manchas","Inflamables. Algunos con peligros para la salud.",["flame","health"],"Ventilar. Sin fuentes de ignición."],
  ["Ropa blanca sucia","Posible contaminación biológica.",["bio"],"Prácticas rutinarias. Guantes. No sacudir."]
 ],
 rules:[
  "Verifique que las líneas de suministro y los envases tengan código de color y etiqueta. Nunca cambie ni reconecte una línea si no está capacitado.",
  "Cambie los tambores en el lugar designado, con guantes, gafas y delantal. Mantenga libre el camino al lavaojos.",
  "Use el dosificador. No premezcle ni rellene botellas a mano.",
  "Los ciclos de lavado y enjuague deben terminar. El producto químico que queda en la ropa blanca puede irritar a huéspedes y personal.",
  "Trate la ropa blanca sucia como potencialmente infecciosa. Con guantes, sin sacudirla, y embólsela en el punto de uso.",
  "Los textiles con aceite o grasa pueden autocalentarse. Siga el ciclo de enfriamiento y su procedimiento para textiles con aceite.",
  "Limpie la pelusa de las secadoras y de los ductos según el calendario.",
  "Reporte de inmediato las fugas, las conexiones flojas o los pisos mojados."
 ],
 never:[["Cloro + neutralizador (sour) o ácido","Gas cloro."],["Cloro + amoníaco","Vapores de cloramina."],["Ropa con aceite dejada en un montón","Combustión espontánea."]],
 scen:[["El tambor de detergente está vacío y un repartidor se ofrece a «cambiar la línea» por usted.","No lo permita. Pida a su supervisor o al representante capacitado del proveedor que lo haga y que confirme que la línea es la correcta."],["Un bulto de toallas que sale de la secadora está muy caliente y huele a aceite.","Extiéndalo para que se enfríe, no lo apile. Repórtelo y siga el procedimiento para textiles con aceite."],["Hay un fuerte olor a cloro cerca de las máquinas.","Salga del área, mantenga alejadas a las demás personas y repórtelo. Puede haber una conexión equivocada o productos mezclados."]]
}
},
SDS: [
 ["Identificación","Nombre del producto, proveedor, teléfono de emergencia y uso recomendado.","necesite confirmar el producto o llamar al proveedor."],
 ["Identificación de peligros","Clases de peligro, pictogramas, palabra de advertencia, indicaciones de peligro y de precaución.","quiera un resumen rápido de lo que puede salir mal."],
 ["Composición / ingredientes","Ingredientes peligrosos y sus concentraciones (algunos pueden omitirse por ser confidenciales).","un médico pregunte qué contiene el producto."],
 ["Medidas de primeros auxilios","Qué hacer después de una exposición de los ojos o la piel, o por inhalación o ingestión.","alguien haya estado expuesto."],
 ["Medidas contra incendios","Extintores adecuados y productos de combustión peligrosos.","un incendio involucre el producto."],
 ["Medidas en caso de liberación accidental","Contención de derrames, limpieza, EPP y procedimientos de emergencia.","un envase gotee o se derrame."],
 ["Manipulación y almacenamiento","Prácticas de manipulación segura y condiciones de almacenamiento, incluidos los materiales incompatibles.","organice el almacenamiento o traslade el producto."],
 ["Controles de exposición / protección personal","Límites de exposición, ventilación y protección de manos, ojos, piel y vías respiratorias.","elija el EPP."],
 ["Propiedades físicas y químicas","Aspecto, olor, pH, punto de inflamación y punto de ebullición.","revise la inflamabilidad o la reactividad."],
 ["Estabilidad y reactividad","Condiciones y materiales que deben evitarse, reacciones peligrosas.","mezcle o almacene cerca de otros productos."],
 ["Información toxicológica","Efectos en la salud, vías de exposición y síntomas.","necesite entender los efectos en la salud."],
 ["Información ecológica","Efectos en el medio ambiente.","planifique la eliminación o un derrame al aire libre."],
 ["Consideraciones sobre la eliminación","Métodos de eliminación segura y manejo de envases.","deseche producto o envases vacíos."],
 ["Información sobre el transporte","Número ONU y clase de envío.","envíe o traslade el producto entre establecimientos."],
 ["Información reglamentaria","Otras normas que se aplican.","su supervisor verifique el cumplimiento."],
 ["Otra información","Fecha de la última revisión y otras notas.","quiera saber si la SDS está vigente."]
],
DRILL: [
 ["Un compañero se echa limpiador en un ojo. ¿Dónde están los pasos de primeros auxilios?",4],
 ["¿Qué guantes y protección para los ojos debe usar?",8],
 ["¿Dónde dice de qué debe almacenarse alejado el producto?",7],
 ["¿Cuál es el punto de inflamación de este producto?",9],
 ["Se vuelca una garrafa. ¿Dónde está el procedimiento de limpieza?",6],
 ["¿Dónde encuentra las clases de peligro y la palabra de advertencia?",2],
 ["¿Qué tipo de extintor es adecuado?",5]
],
TILE: {
 basics:"Las tres partes de WHMIS, sus tres derechos y quién es responsable de qué.",
 pictograms:"Reconozca los nueve símbolos de peligro y los productos donde los encontrará.",
 labels:"Lea una etiqueta del proveedor y sepa cuándo se requiere una etiqueta del lugar de trabajo.",
 sds:"Encuentre rápido lo que necesita en una hoja de datos de seguridad de 16 secciones.",
 handling:"Controles, EPP, primeros auxilios, derrames y productos que nunca deben mezclarse.",
 housekeeping:"Habitaciones, baños, carritos y estaciones de dilución.",
 maintenance:"Productos de piscina, combustibles, solventes, cilindros y reglas de almacenamiento.",
 kitchen:"Limpiadores, sanitizantes, lavavajillas, CO2 y separación por inocuidad alimentaria.",
 laundry:"Dosificadores, tambores, cloro y neutralizador (sour), y ropa blanca sucia."
},
LAB: [
 ["id","Identificador del producto","El nombre de la etiqueta debe coincidir con el nombre de la SDS."],
 ["pic","Pictogramas","Rombos con borde rojo que muestran el tipo de peligro."],
 ["sig","Palabra de advertencia","DANGER (peligro) para peligros graves. WARNING (advertencia) para peligros menos graves."],
 ["haz","Indicaciones de peligro","Cuál es el peligro, con palabras estándar."],
 ["pre","Indicaciones de precaución","Qué hacer para prevenir daños, responder a una exposición, almacenar y eliminar."],
 ["sup","Identificador del proveedor","Quién fabricó o suministró el producto, con información de contacto."],
 ["sds","Referencia a la SDS","Un aviso para leer la SDS y ver todos los detalles."]
],
FIELDS: [["prop","Nombre del establecimiento"],["eye","Ubicación de los lavaojos y las duchas"],["sds","Dónde se guardan las SDS"],["store","Áreas de almacenamiento de productos químicos"],["spill","Ubicación de los kits para derrames"],["sup","Supervisor y contacto de emergencia"],["jhsc","Contacto del representante o comité de salud y seguridad"]]
};
