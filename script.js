document.addEventListener('DOMContentLoaded', () => {

    const appData = {
        'Título Preliminar': {
            resumen: `<h6>Resumen General</h6><p>Establece los principios fundamentales del Estado. Define a España como un Estado social y democrático de Derecho, cuya soberanía reside en el pueblo. La forma política es la Monarquía parlamentaria. Consagra la unidad de España y la autonomía de sus nacionalidades y regiones.</p><h6>Desglose por Artículos</h6><p><strong>Art. 1:</strong> Define a España como Estado social y democrático de Derecho, con valores superiores de libertad, justicia, igualdad y pluralismo político. La soberanía reside en el pueblo y la forma política es la Monarquía parlamentaria.<br><strong>Art. 2:</strong> Se basa en la indisoluble unidad de la Nación española, reconociendo y garantizando el derecho a la autonomía de las nacionalidades y regiones.<br><strong>Art. 3:</strong> El castellano es la lengua oficial. Las demás lenguas españolas serán cooficiales en sus respectivas Comunidades Autónomas.<br><strong>Art. 4:</strong> Describe la bandera de España.<br><strong>Art. 5:</strong> La capital del Estado es la villa de Madrid.<br><strong>Art. 6:</strong> Regula los partidos políticos como expresión del pluralismo político.<br><strong>Art. 7:</strong> Regula los sindicatos y las asociaciones empresariales.<br><strong>Art. 8:</strong> Define la misión de las Fuerzas Armadas: garantizar la soberanía, independencia e integridad territorial y el ordenamiento constitucional.<br><strong>Art. 9:</strong> Sujeción de ciudadanos y poderes públicos a la Constitución. Garantiza principios como la legalidad, la jerarquía normativa y la irretroactividad de las disposiciones sancionadoras no favorables.</p>`,
            preguntas: [
                { pregunta: 'Según el Art. 9, ¿qué principio se garantiza respecto a las normas sancionadoras desfavorables?', opciones: ['Su aplicación retroactiva', 'Su irretroactividad', 'Su anulación inmediata', 'Su consulta popular'], respuesta: 'Su irretroactividad' },
                { pregunta: '¿Qué dos conceptos sobre la organización de España consagra el Art. 2?', opciones: ['Centralismo y federalismo', 'Unidad y autonomía', 'Confederalismo y unidad', 'Monarquía y República'], respuesta: 'Unidad y autonomía' },
                { pregunta: 'Además de los ciudadanos, ¿quiénes están sujetos a la Constitución según el Art. 9?', opciones: ['Solo el Gobierno', 'Solo el Rey', 'Los poderes públicos', 'Solo los extranjeros'], respuesta: 'Los poderes públicos' },
                { pregunta: '¿Cuál de las siguientes NO es una misión de las Fuerzas Armadas según el Art. 8?', opciones: ['Garantizar la soberanía', 'Defender la integridad territorial', 'Garantizar el ordenamiento constitucional', 'Dirigir la política del Gobierno'], respuesta: 'Dirigir la política del Gobierno' },
                { pregunta: '¿Qué valor superior del ordenamiento jurídico NO se menciona en el Art. 1?', opciones: ['Libertad', 'Seguridad', 'Justicia', 'Igualdad'], respuesta: 'Seguridad' }
            ]
        },
        'Título I: Derechos y Deberes': {
            resumen: `<h6>Resumen General</h6><p>Es el catálogo de los derechos y libertades de los españoles. Se estructura en 5 capítulos que abordan la nacionalidad, los derechos fundamentales (vida, honor, educación, huelga), los principios rectores de la política social y económica (salud, vivienda, cultura), las garantías de estos derechos y su posible suspensión en situaciones excepcionales.</p><h6>Desglose por Artículos (Selección)</h6><p><strong>Art. 10:</strong> La dignidad de la persona y los derechos inviolables son el fundamento del orden político. Las normas de derechos fundamentales se interpretarán según la Declaración Universal de Derechos Humanos.<br><strong>Art. 14:</strong> Proclama la igualdad de todos los españoles ante la ley.<br><strong>Art. 15:</strong> Derecho a la vida y a la integridad física y moral. Queda abolida la pena de muerte, salvo excepciones en leyes penales militares para tiempos de guerra.<br><strong>Art. 20:</strong> Reconoce y protege las libertades de expresión, producción literaria y artística, y de cátedra.<br><strong>Art. 23:</strong> Derecho a participar en los asuntos públicos, directamente o por medio de representantes.<br><strong>Art. 27:</strong> Derecho a la educación y libertad de enseñanza.<br><strong>Art. 35:</strong> Deber de trabajar y derecho al trabajo.<br><strong>Art. 53:</strong> Regula las garantías de los derechos y libertades.<br><strong>Art. 55:</strong> Regula la suspensión de derechos en estados de excepción o de sitio.</p>`,
            preguntas: [
                { pregunta: '¿Con qué documento internacional deben interpretarse las normas sobre derechos fundamentales según el Art. 10?', opciones: ['El Tratado de Lisboa', 'La Carta de las Naciones Unidas', 'La Declaración Universal de Derechos Humanos', 'El Convenio Europeo de Derechos Humanos'], respuesta: 'La Declaración Universal de Derechos Humanos' },
                { pregunta: 'El Art. 15 abole la pena de muerte, pero ¿con qué única salvedad?', opciones: ['Delitos de terrorismo', 'Lo que dispongan las leyes penales militares para tiempos de guerra', 'Crímenes de lesa humanidad', 'Traición al Jefe del Estado'], respuesta: 'Lo que dispongan las leyes penales militares para tiempos de guerra' },
                { pregunta: '¿Qué derecho fundamental NO está protegido por el recurso de amparo según el Art. 53?', opciones: ['El derecho a la vida (Art. 15)', 'La libertad de expresión (Art. 20)', 'El derecho a la propiedad privada (Art. 33)', 'La igualdad ante la ley (Art. 14)'], respuesta: 'El derecho a la propiedad privada (Art. 33)' },
                { pregunta: 'Según el Art. 55, la suspensión de derechos y libertades puede ocurrir durante la declaración de...', opciones: ['...estado de alarma o emergencia.', '...estado de excepción o de sitio.', '...crisis económica.', '...emergencia sanitaria.'], respuesta: '...estado de excepción o de sitio.' },
                { pregunta: '¿Cuál de estos derechos se considera un "Principio Rector de la Política Social y Económica" (Cap. III) y no un "Derecho Fundamental" (Cap. II)?', opciones: ['Derecho a la educación (Art. 27)', 'Derecho a la huelga (Art. 28)', 'Derecho a la protección de la salud (Art. 43)', 'Libertad de cátedra (Art. 20)'], respuesta: 'Derecho a la protección de la salud (Art. 43)' }
            ]
        },
        'Título II: De la Corona': {
            resumen: `<h6>Resumen General</h6><p>Regula la figura del Jefe del Estado, el Rey. Establece su rol como símbolo de unidad, sus funciones de arbitraje y moderación, y su inviolabilidad. Detalla la sucesión, la regencia, la tutela del Rey menor y las funciones que le atribuye la Constitución, siempre con el preceptivo refrendo.</p><h6>Desglose por Artículos</h6><p><strong>Art. 56:</strong> El Rey es el Jefe del Estado. Su persona es inviolable y no está sujeta a responsabilidad. Sus actos serán siempre refrendados.<br><strong>Art. 57:</strong> La Corona es hereditaria, siguiendo un orden de primogenitura y representación, con preferencia del varón a la mujer.<br><strong>Art. 61:</strong> El Rey prestará juramento de desempeñar fielmente sus funciones y guardar la Constitución.<br><strong>Art. 62:</strong> Enumera las funciones del Rey, como sancionar leyes, convocar elecciones, proponer candidato a Presidente del Gobierno y el mando supremo de las Fuerzas Armadas.<br><strong>Art. 64:</strong> Los actos del Rey serán refrendados por el Presidente del Gobierno, los ministros o el Presidente del Congreso, quienes son responsables de dichos actos.</p>`,
            preguntas: [
                { pregunta: '¿Qué sucede si una persona con derecho a la sucesión en el trono contrae matrimonio contra la prohibición expresa del Rey y las Cortes Generales (Art. 57)?', opciones: ['Pierde sus derechos de sucesión solo temporalmente', 'Queda excluida de la sucesión por sí y sus descendientes', 'Debe abdicar de sus títulos nobiliarios', 'No sucede nada, es un acto privado'], respuesta: 'Queda excluida de la sucesión por sí y sus descendientes' },
                { pregunta: '¿Cuál de los siguientes actos del Rey NO requiere refrendo según el Art. 65.2?', opciones: ['Nombrar al Presidente del Gobierno', 'Disolver las Cortes Generales', 'Nombrar y relevar a los miembros civiles y militares de su Casa', 'Convocar un referéndum'], respuesta: 'Nombrar y relevar a los miembros civiles y militares de su Casa' },
                { pregunta: 'Según el Art. 64, si el Rey propone un candidato a Presidente del Gobierno, ¿quién debe refrendar ese acto?', opciones: ['El Presidente del Gobierno saliente', 'El Presidente del Senado', 'El Presidente del Congreso de los Diputados', 'El Ministro de Justicia'], respuesta: 'El Presidente del Congreso de los Diputados' },
                { pregunta: 'La inviolabilidad del Rey (Art. 56) significa que...', opciones: ['...no puede ser criticado.', '...no puede ser juzgado ni se le puede exigir responsabilidad.', '...solo puede ser juzgado por el Tribunal Supremo.', '...sus decisiones no pueden ser recurridas.'], respuesta: '...no puede ser juzgado ni se le puede exigir responsabilidad.' },
                { pregunta: 'Si no hay ninguna persona llamada a la Regencia, ¿quién la nombra? (Art. 59)', opciones: ['El Gobierno en funciones', 'El Tribunal Constitucional', 'Las Cortes Generales', 'El Consejo de Estado'], respuesta: 'Las Cortes Generales' }
            ]
        },
        'Título III: De las Cortes Generales': {
            resumen: `<h6>Resumen General</h6><p>Describe el poder legislativo, las Cortes Generales, formadas por el Congreso y el Senado. Regula su composición, elección, funciones (legislativa, presupuestaria, control al Gobierno), el estatuto de los parlamentarios y el procedimiento de elaboración de leyes.</p><h6>Desglose por Artículos</h6><p><strong>Art. 66:</strong> Las Cortes Generales representan al pueblo español, son inviolables y ejercen la potestad legislativa.<br><strong>Art. 68:</strong> Regula el Congreso de los Diputados (entre 300 y 400 diputados, elegidos por 4 años).<br><strong>Art. 69:</strong> Regula el Senado, definido como la Cámara de representación territorial.<br><strong>Art. 70:</strong> Establece las causas de inelegibilidad e incompatibilidad de los parlamentarios.<br><strong>Art. 81:</strong> Define las leyes orgánicas y exige mayoría absoluta del Congreso para su aprobación.<br><strong>Art. 87:</strong> Regula la iniciativa legislativa (Gobierno, Congreso, Senado, Asambleas de CCAA e iniciativa popular).<br><strong>Art. 90:</strong> Proceso de tramitación de leyes en el Senado, que tiene capacidad de veto (requiere mayoría absoluta).<br><strong>Art. 92:</strong> Regula el referéndum consultivo.</p>`,
            preguntas: [
                { pregunta: '¿Qué mayoría se necesita en el Congreso para levantar el veto del Senado a un proyecto de ley (Art. 90)?', opciones: ['Mayoría simple', 'Mayoría de dos tercios', 'Mayoría absoluta', 'Unanimidad'], respuesta: 'Mayoría absoluta' },
                { pregunta: 'La iniciativa legislativa popular (Art. 87) requiere un mínimo de 500.000 firmas, pero ¿qué materia está excluida de esta iniciativa?', opciones: ['Reforma del Código Penal', 'Materias propias de ley orgánica', 'Creación de nuevos impuestos', 'Regulación del comercio'], respuesta: 'Materias propias de ley orgánica' },
                { pregunta: 'Según el Art. 69, el Senado es la cámara de...', opciones: ['...representación popular directa.', '...representación de los partidos políticos.', '...representación territorial.', '...control judicial.'], respuesta: '...representación territorial.' },
                { pregunta: '¿Cuál de las siguientes personas es inelegible para ser diputado o senador según el Art. 70?', opciones: ['Un alcalde', 'Un miembro del Tribunal Constitucional', 'Un profesor de universidad', 'Un empresario'], respuesta: 'Un miembro del Tribunal Constitucional' },
                { pregunta: 'Para aprobar, modificar o derogar una ley orgánica, el Art. 81 exige una votación final en el Congreso con resultado de...', opciones: ['...mayoría simple de los presentes.', '...mayoría de tres quintos.', '...mayoría absoluta del total de diputados.', '...consenso de todos los grupos parlamentarios.'], respuesta: '...mayoría absoluta del total de diputados.' }
            ]
        },
        'Título IV: Del Gobierno y la Administración': {
            resumen: `<h6>Resumen General</h6><p>Define el poder ejecutivo. El Gobierno dirige la política interior y exterior, la Administración y la defensa. Se compone del Presidente, Vicepresidentes y Ministros. El Presidente es investido por el Congreso. La Administración Pública sirve con objetividad a los intereses generales.</p><h6>Desglose por Artículos</h6><p><strong>Art. 97:</strong> Establece las funciones del Gobierno.<br><strong>Art. 98:</strong> Composición del Gobierno.<br><strong>Art. 99:</strong> Proceso de investidura del Presidente del Gobierno.<br><strong>Art. 101:</strong> El Gobierno cesa tras las elecciones, por pérdida de confianza o por dimisión o fallecimiento del Presidente.<br><strong>Art. 103:</strong> Principios de actuación de la Administración Pública (eficacia, jerarquía, descentralización...).</p>`,
            preguntas: [
                { pregunta: 'En el proceso de investidura (Art. 99), ¿qué mayoría necesita un candidato en la primera votación en el Congreso?', opciones: ['Mayoría simple', 'Mayoría de dos tercios', 'Mayoría absoluta', 'Unanimidad'], respuesta: 'Mayoría absoluta' },
                { pregunta: 'Si ningún candidato logra la confianza del Congreso en el plazo de dos meses desde la primera votación, ¿qué ocurre (Art. 99)?', opciones: ['El Rey nombra un gobierno técnico', 'El Rey disuelve las Cámaras y convoca nuevas elecciones', 'Se prorroga el gobierno en funciones indefinidamente', 'El Senado propone un candidato'], respuesta: 'El Rey disuelve las Cámaras y convoca nuevas elecciones' },
                { pregunta: '¿Cuál de las siguientes NO es una función del Gobierno según el Art. 97?', opciones: ['Dirigir la política interior y exterior', 'Ejercer la potestad legislativa', 'La función ejecutiva', 'La potestad reglamentaria'], respuesta: 'Ejercer la potestad legislativa' },
                { pregunta: '¿En qué situación un Gobierno cesante continúa en funciones (Art. 101)?', opciones: ['Nunca, el cese es inmediato', 'Solo por un mes', 'Hasta la toma de posesión del nuevo Gobierno', 'Hasta que el Rey lo decida'], respuesta: 'Hasta la toma de posesión del nuevo Gobierno' },
                { pregunta: 'El Art. 103 establece que la Administración Pública sirve con objetividad a...', opciones: ['...los intereses del Gobierno.', '...las directrices de la Unión Europea.', '...los intereses generales.', '...los intereses de los partidos políticos.'], respuesta: '...los intereses generales.' }
            ]
        },
        'Título V: Relaciones Gobierno-Cortes': {
            resumen: `<h6>Resumen General</h6><p>Articula los mecanismos de control parlamentario sobre el Gobierno. El Gobierno responde solidariamente ante el Congreso. Incluye instrumentos como las interpelaciones, las preguntas, la cuestión de confianza y la moción de censura.</p><h6>Desglose por Artículos</h6><p><strong>Art. 108:</strong> El Gobierno responde solidariamente de su gestión política ante el Congreso.<br><strong>Art. 112:</strong> La cuestión de confianza, planteada por el Presidente del Gobierno, requiere mayoría simple.<br><strong>Art. 113:</strong> La moción de censura, propuesta por el Congreso, exige mayoría absoluta y debe incluir un candidato alternativo.<br><strong>Art. 115:</strong> El Presidente del Gobierno puede proponer la disolución de las Cámaras.</p>`,
            preguntas: [
                { pregunta: '¿Quién puede plantear una cuestión de confianza (Art. 112)?', opciones: ['Cualquier ministro', 'El Presidente del Gobierno', 'El líder de la oposición', '50 diputados'], respuesta: 'El Presidente del Gobierno' },
                { pregunta: 'Una moción de censura (Art. 113) es "constructiva", lo que significa que debe...', opciones: ['...ser apoyada por todos los partidos.', '...incluir un programa de gobierno detallado.', '...incluir un candidato a la Presidencia del Gobierno.', '...ser presentada por el Senado.'], respuesta: '...incluir un candidato a la Presidencia del Gobierno.' },
                { pregunta: '¿Qué mayoría se necesita para que prospere una moción de censura (Art. 113)?', opciones: ['Mayoría simple', 'Mayoría absoluta del Congreso', 'Mayoría de dos tercios', 'Mayoría absoluta del Congreso y del Senado'], respuesta: 'Mayoría absoluta del Congreso' },
                { pregunta: 'Si el Congreso niega su confianza al Gobierno (Art. 114), ¿qué ocurre?', opciones: ['El Gobierno sigue en funciones', 'Se convocan elecciones automáticamente', 'El Gobierno presenta su dimisión al Rey', 'El Rey modera para buscar un acuerdo'], respuesta: 'El Gobierno presenta su dimisión al Rey' },
                { pregunta: '¿Puede el Presidente del Gobierno disolver las Cortes mientras está en trámite una moción de censura (Art. 115)?', opciones: ['Sí, en cualquier momento', 'Sí, pero necesita permiso del Rey', 'No, está expresamente prohibido', 'Solo puede disolver el Senado'], respuesta: 'No, está expresamente prohibido' }
            ]
        },
        'Título VI: Del Poder Judicial': {
            resumen: `<h6>Resumen General</h6><p>Establece un poder judicial independiente, sometido únicamente al imperio de la ley. La justicia emana del pueblo. Se regula el gobierno de los jueces a través del Consejo General del Poder Judicial (CGPJ) y se define al Tribunal Supremo como el órgano jurisdiccional superior en todos los órdenes.</p><h6>Desglose por Artículos</h6><p><strong>Art. 117:</strong> La justicia emana del pueblo y se administra por Jueces y Magistrados independientes, inamovibles y responsables. El principio de unidad jurisdiccional es la base.<br><strong>Art. 122:</strong> Regula el Consejo General del Poder Judicial como órgano de gobierno de los jueces.<br><strong>Art. 123:</strong> Establece el Tribunal Supremo como órgano superior, salvo en materia de garantías constitucionales.<br><strong>Art. 124:</strong> Regula el Ministerio Fiscal, que actúa en defensa de la legalidad y los derechos de los ciudadanos.</p>`,
            preguntas: [
                { pregunta: 'Según el Art. 117, el principio de unidad jurisdiccional es la base de la organización de los Tribunales. ¿Qué única jurisdicción se menciona como una excepción regulada por ley?', opciones: ['La jurisdicción eclesiástica', 'La jurisdicción militar', 'La jurisdicción deportiva', 'La jurisdicción de la Corona'], respuesta: 'La jurisdicción militar' },
                { pregunta: '¿Quién preside el Consejo General del Poder Judicial (Art. 122)?', opciones: ['El Ministro de Justicia', 'Un vocal elegido por sus miembros', 'El Presidente del Tribunal Supremo', 'El Presidente del Congreso'], respuesta: 'El Presidente del Tribunal Supremo' },
                { pregunta: 'El Tribunal Supremo es el órgano jurisdiccional superior en todos los órdenes, ¿salvo en qué materia (Art. 123)?', opciones: ['Materia electoral', 'Conflictos internacionales', 'Garantías constitucionales', 'Aforamientos'], respuesta: 'Garantías constitucionales' },
                { pregunta: '¿Bajo qué principios actúa el Ministerio Fiscal (Art. 124)?', opciones: ['Independencia y objetividad', 'Unidad de actuación y dependencia jerárquica', 'Pluralidad y desconcentración', 'Autonomía y responsabilidad'], respuesta: 'Unidad de actuación y dependencia jerárquica' },
                { pregunta: 'El Art. 117 establece que los Jueces y Magistrados están sometidos únicamente a...', opciones: ['...las órdenes del CGPJ.', '...la jurisprudencia del Tribunal Supremo.', '...el imperio de la ley.', '...la voluntad popular.'], respuesta: '...el imperio de la ley.' }
            ]
        },
        'Título VII: Economía y Hacienda': {
            resumen: `<h6>Resumen General</h6><p>Subordina toda la riqueza del país al interés general. Reconoce la iniciativa pública en la actividad económica. Establece la potestad del Estado para la planificación económica. Regula los Presupuestos Generales del Estado, el Tribunal de Cuentas y el principio de estabilidad presupuestaria.</p><h6>Desglose por Artículos</h6><p><strong>Art. 128:</strong> Toda la riqueza del país está subordinada al interés general.<br><strong>Art. 131:</strong> El Estado, mediante ley, podrá planificar la actividad económica general.<br><strong>Art. 134:</strong> Regula los Presupuestos Generales del Estado, de elaboración por el Gobierno y aprobación por las Cortes.<br><strong>Art. 135:</strong> Principio de estabilidad presupuestaria. El pago de la deuda pública tiene prioridad absoluta.<br><strong>Art. 136:</strong> El Tribunal de Cuentas es el supremo órgano fiscalizador de las cuentas y de la gestión económica del Estado.</p>`,
            preguntas: [
                { pregunta: 'Según el Art. 135, el pago de los créditos para satisfacer los intereses y el capital de la deuda pública de las Administraciones...', opciones: ['...se realizará si hay superávit.', '...gozará de prioridad absoluta.', '...dependerá de la situación económica.', '...puede ser modificado por enmienda.'], respuesta: '...gozará de prioridad absoluta.' },
                { pregunta: '¿A quién corresponde la elaboración de los Presupuestos Generales del Estado (Art. 134)?', opciones: ['A las Cortes Generales', 'Al Tribunal de Cuentas', 'Al Gobierno', 'A una comisión de expertos'], respuesta: 'Al Gobierno' },
                { pregunta: 'El Tribunal de Cuentas (Art. 136) depende directamente de...', opciones: ['...el Gobierno.', '...el Ministerio de Hacienda.', '...el Tribunal Supremo.', '...las Cortes Generales.'], respuesta: '...las Cortes Generales.' },
                { pregunta: '¿Puede la Ley de Presupuestos crear tributos (Art. 134)?', opciones: ['Sí, es su función principal', 'No, aunque puede modificarlos si una ley tributaria sustantiva lo prevé', 'Solo impuestos indirectos', 'Únicamente tasas'], respuesta: 'No, aunque puede modificarlos si una ley tributaria sustantiva lo prevé' },
                { pregunta: 'El Art. 128 establece que toda la riqueza del país, sea cual sea su titularidad, está subordinada a...', opciones: ['...la Corona.', '...el interés general.', '...las políticas de la Unión Europea.', '...el crecimiento económico.'], respuesta: '...el interés general.' }
            ]
        },
        'Título VIII: Organización Territorial': {
            resumen: `<h6>Resumen General</h6><p>Define la organización territorial de España en municipios, provincias y Comunidades Autónomas, todas con autonomía para la gestión de sus intereses. Establece las vías de acceso a la autonomía, las competencias que pueden asumir las CCAA y las que son exclusivas del Estado.</p><h6>Desglose por Artículos</h6><p><strong>Art. 137:</strong> Define la organización territorial del Estado.<br><strong>Art. 143:</strong> Vía de acceso a la autonomía para las provincias con características comunes.<br><strong>Art. 148:</strong> Lista de competencias que pueden asumir las CCAA.<br><strong>Art. 149:</strong> Lista de competencias exclusivas del Estado (defensa, relaciones internacionales, justicia, etc.).<br><strong>Art. 155:</strong> Mecanismo de coerción estatal para obligar a una CCAA al cumplimiento forzoso de sus obligaciones si atenta gravemente contra el interés general de España.</p>`,
            preguntas: [
                { pregunta: '¿Cuál de las siguientes competencias es exclusiva del Estado según el Art. 149?', opciones: ['Sanidad e higiene', 'Relaciones internacionales', 'Turismo en su ámbito territorial', 'Asistencia social'], respuesta: 'Relaciones internacionales' },
                { pregunta: 'Para aplicar las medidas del Art. 155 a una CCAA, el Gobierno necesita la aprobación de...', opciones: ['...el Congreso por mayoría absoluta.', '...el Senado por mayoría absoluta.', '...el Tribunal Constitucional.', '...el Rey.'], respuesta: '...el Senado por mayoría absoluta.' },
                { pregunta: 'Según el Art. 137, ¿cuál de las siguientes NO es una entidad en la que se organiza territorialmente el Estado?', opciones: ['Municipio', 'Comarca', 'Provincia', 'Comunidad Autónoma'], respuesta: 'Comarca' },
                { pregunta: 'Las normas del Estado prevalecerán en caso de conflicto sobre las de las CCAA en todo lo que no esté atribuido a la exclusiva competencia de éstas. ¿Cómo actuará el derecho estatal en los demás casos? (Art. 149.3)', opciones: ['Será siempre preferente', 'Será supletorio del derecho de las CCAA', 'No se aplicará', 'Necesitará ratificación autonómica'], respuesta: 'Será supletorio del derecho de las CCAA' },
                { pregunta: 'El Art. 145.1 establece una prohibición expresa sobre las CCAA. ¿Cuál?', opciones: ['Tener policía propia', 'La federación de Comunidades Autónomas', 'Recaudar impuestos propios', 'Tener una lengua cooficial'], respuesta: 'La federación de Comunidades Autónomas' }
            ]
        },
        'Título IX: Del Tribunal Constitucional': {
            resumen: `<h6>Resumen General</h6><p>Regula el máximo intérprete de la Constitución. Se compone de 12 miembros. Es competente para conocer del recurso de inconstitucionalidad, el recurso de amparo, y los conflictos de competencia entre el Estado y las CCAA.</p><h6>Desglose por Artículos</h6><p><strong>Art. 159:</strong> Composición del Tribunal Constitucional (12 miembros nombrados por el Rey a propuesta de Congreso, Senado, Gobierno y CGPJ).<br><strong>Art. 161:</strong> Competencias del TC.<br><strong>Art. 162:</strong> Legitimación para interponer recurso de inconstitucionalidad y de amparo.<br><strong>Art. 164:</strong> Las sentencias del TC tienen plenos efectos frente a todos y valor de cosa juzgada.</p>`,
            preguntas: [
                { pregunta: '¿Quiénes proponen a los 12 miembros del Tribunal Constitucional (Art. 159)?', opciones: ['Congreso, Senado, Gobierno y Rey', 'Congreso, Senado, Gobierno y CGPJ', 'Congreso, Senado, Jueces y Fiscales', 'Partidos políticos y sindicatos'], respuesta: 'Congreso, Senado, Gobierno y CGPJ' },
                { pregunta: '¿Quién está legitimado para interponer un recurso de amparo (Art. 162)?', opciones: ['Solo los jueces y tribunales', 'Toda persona natural o jurídica con interés legítimo, el Defensor del Pueblo y el Ministerio Fiscal', 'Solo el Presidente del Gobierno', 'Únicamente los procuradores'], respuesta: 'Toda persona natural o jurídica con interés legítimo, el Defensor del Pueblo y el Ministerio Fiscal' },
                { pregunta: 'La impugnación por el Gobierno de disposiciones de las CCAA ante el TC produce un efecto inicial (Art. 161.2). ¿Cuál?', opciones: ['La nulidad inmediata de la norma', 'La suspensión de la disposición o resolución recurrida', 'Una sanción económica a la CCAA', 'No tiene ningún efecto hasta la sentencia'], respuesta: 'La suspensión de la disposición o resolución recurrida' },
                { pregunta: '¿Por cuántos años son designados los miembros del Tribunal Constitucional (Art. 159)?', opciones: ['4 años', '5 años', '9 años', 'Vitalicio'], respuesta: '9 años' },
                { pregunta: 'Las sentencias del TC que declaran la inconstitucionalidad de una ley tienen plenos efectos frente a todos a partir de... (Art. 164)', opciones: ['...su redacción.', '...su notificación a las partes.', '...el día siguiente de su publicación en el BOE.', '...que el Presidente del TC lo decida.'], respuesta: '...el día siguiente de su publicación en el BOE.' }
            ]
        },
        'Título X: De la Reforma Constitucional': {
            resumen: `<h6>Resumen General</h6><p>Establece los dos procedimientos para la reforma de la Constitución: uno ordinario y uno agravado, mucho más rígido, para las partes más importantes del texto.</p><h6>Desglose por Artículos</h6><p><strong>Art. 167:</strong> Procedimiento de reforma ordinaria (mayoría de 3/5 de cada Cámara).<br><strong>Art. 168:</strong> Procedimiento agravado para revisión total o que afecte al Título Preliminar, Capítulo II Sección 1ª del Título I, o al Título II. Requiere mayoría de 2/3, disolución de las Cortes, ratificación de las nuevas Cámaras y referéndum.<br><strong>Art. 169:</strong> Prohíbe iniciar la reforma en tiempo de guerra o de vigencia de los estados de alarma, excepción o sitio.</p>`,
            preguntas: [
                { pregunta: '¿Qué Título de la Constitución NO exige el procedimiento de reforma agravado del Art. 168?', opciones: ['Título Preliminar (Principios Fundamentales)', 'Título II (De la Corona)', 'Título I, Cap. II, Sec. 1ª (Derechos Fundamentales)', 'Título VI (Del Poder Judicial)'], respuesta: 'Título VI (Del Poder Judicial)' },
                { pregunta: 'En el procedimiento de reforma ordinaria (Art. 167), si no hay acuerdo entre Congreso y Senado, se crea una Comisión paritaria. Si el texto de esta comisión no se aprueba, ¿qué opción queda?', opciones: ['El Rey decide', 'El Congreso puede aprobarlo por mayoría de dos tercios', 'Se convoca un referéndum', 'El proyecto decae'], respuesta: 'El Congreso puede aprobarlo por mayoría de dos tercios' },
                { pregunta: '¿Qué paso es obligatorio en el procedimiento agravado (Art. 168) que solo es opcional en el ordinario?', opciones: ['La aprobación por el Congreso', 'La disolución de las Cortes y convocatoria de elecciones', 'La sanción del Rey', 'La publicación en el BOE'], respuesta: 'La disolución de las Cortes y convocatoria de elecciones' },
                { pregunta: '¿En qué situación el Art. 169 prohíbe iniciar una reforma constitucional?', opciones: ['Durante una crisis económica', 'En tiempo de guerra o estado de sitio', 'Durante un gobierno en funciones', 'En año electoral'], respuesta: 'En tiempo de guerra o estado de sitio' },
                { pregunta: 'Para una reforma ordinaria (Art. 167), ¿es siempre obligatorio un referéndum?', opciones: ['Sí, siempre', 'Nunca', 'Solo si lo solicita una décima parte de los miembros de cualquiera de las Cámaras', 'Solo si lo pide el Gobierno'], respuesta: 'Solo si lo solicita una décima parte de los miembros de cualquiera de las Cámaras' }
            ]
        },
        'Disposiciones': {
            resumen: `<h6>Resumen General</h6><p>Son un conjunto de normas para resolver cuestiones transitorias, aclarar situaciones preexistentes y establecer la entrada en vigor.</p><h6>Desglose</h6><p><strong>Disposiciones Adicionales:</strong> Amparan los derechos históricos de los territorios forales (País Vasco y Navarra) y regulan el régimen fiscal de Canarias.<br><strong>Disposiciones Transitorias:</strong> Regulan el paso del ordenamiento preconstitucional al nuevo, por ejemplo, cómo se constituían las CCAA al principio.<br><strong>Disposición Derogatoria:</strong> Anula expresamente todo el entramado de Leyes Fundamentales del régimen franquista y cualquier otra ley que se oponga a la Constitución.<br><strong>Disposición Final:</strong> Ordena la entrada en vigor de la Constitución el mismo día de su publicación en el BOE y su publicación en las demás lenguas de España.</p>`,
            preguntas: [
                { pregunta: '¿Qué disposición ampara y respeta los derechos históricos de los territorios forales?', opciones: ['La Disposición Final', 'La Disposición Adicional Primera', 'La Disposición Transitoria Segunda', 'La Disposición Derogatoria'], respuesta: 'La Disposición Adicional Primera' },
                { pregunta: 'La Disposición Derogatoria anula un conjunto de leyes. ¿A qué etapa política pertenecían principalmente?', opciones: ['A la II República', 'Al Sexenio Revolucionario', 'Al régimen Franquista', 'A la Restauración borbónica'], respuesta: 'Al régimen Franquista' },
                { pregunta: '¿Cuándo entró en vigor la Constitución, según su Disposición Final?', opciones: ['Al día siguiente de su publicación en el BOE', 'El mismo día de su publicación en el BOE', 'Un mes después de su publicación', 'El 6 de diciembre de 1978'], respuesta: 'El mismo día de su publicación en el BOE' },
                { pregunta: 'El régimen económico y fiscal de un territorio concreto requiere un informe previo de su CCAA para ser modificado. ¿De qué territorio se trata (Disposición Adicional Tercera)?', opciones: ['Ceuta y Melilla', 'Baleares', 'Canarias', 'Galicia'], respuesta: 'Canarias' },
                { pregunta: '¿Qué ley, entre otras, es explícitamente derogada por la Disposición Derogatoria?', opciones: ['La Ley de Prensa de 1966', 'La Ley de Principios del Movimiento Nacional de 1958', 'El Código Civil de 1889', 'La Ley de Enjuiciamiento Criminal'], respuesta: 'La Ley de Principios del Movimiento Nacional de 1958' }
            ]
        }
    };

    const chaptersNav = document.getElementById('chapters-nav');
    const chapterContent = document.getElementById('chapter-content');
    const quizArea = document.getElementById('quiz-area');
    const contentArea = document.getElementById('content-area');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');

    let chapterStatus = {}; // { 'Título Preliminar': { completed: false, score: 0 } }
    let currentChapter = null;

    function initializeApp() {
        const chapters = Object.keys(appData);
        chaptersNav.innerHTML = ''; // Limpiar botones viejos
        chapters.forEach((title, index) => {
            chapterStatus[title] = { completed: false, score: 0 };

            const button = document.createElement('button');
            button.className = 'chapter-btn';
            
            // Acortar nombres largos para los botones
            let buttonText = title;
            if (title.startsWith('Título I:')) buttonText = 'T.I: Derechos';
            if (title.startsWith('Título III:')) buttonText = 'T.III: Cortes';
            if (title.startsWith('Título IV:')) buttonText = 'T.IV: Gobierno';
            if (title.startsWith('Título V:')) buttonText = 'T.V: Relaciones';
            if (title.startsWith('Título VI:')) buttonText = 'T.VI: P. Judicial';
            if (title.startsWith('Título VII:')) buttonText = 'T.VII: Economía';
            if (title.startsWith('Título VIII:')) buttonText = 'T.VIII: Territorio';
            if (title.startsWith('Título IX:')) buttonText = 'T.IX: T. Const.';
            if (title.startsWith('Título X:')) buttonText = 'T.X: Reforma';


            button.textContent = buttonText;
            button.title = title; // Tooltip con el nombre completo
            button.dataset.chapter = title;
            button.disabled = index > 0; 
            button.addEventListener('click', () => loadChapter(title));
            chaptersNav.appendChild(button);
        });
        updateProgress();
    }

    function loadChapter(title) {
        currentChapter = title;
        const data = appData[title];

        chapterContent.innerHTML = `<h2>${title}</h2><div>${data.resumen}</div>`;
        quizArea.innerHTML = '';
        quizArea.classList.add('hidden');
        chapterContent.classList.remove('hidden');

        if (!chapterStatus[title].completed) {
            const startQuizBtn = document.createElement('button');
            startQuizBtn.textContent = 'Realizar Test';
            startQuizBtn.id = 'submit-quiz-btn'; 
            startQuizBtn.style.marginTop = '1.5rem';
            startQuizBtn.onclick = () => showQuiz(title);
            chapterContent.appendChild(startQuizBtn);
        }
    }

    function showQuiz(title) {
        const data = appData[title];
        chapterContent.classList.add('hidden');
        quizArea.classList.remove('hidden');

        let quizHTML = `<h3>Test del ${title}</h3><form id="quiz-form">`;
        data.preguntas.forEach((q, index) => {
            quizHTML += `<div class="quiz-question">
                <p>${index + 1}. ${q.pregunta}</p>
                <div class="quiz-options">`;
            
            // Randomize options
            const shuffledOptions = [...q.opciones].sort(() => Math.random() - 0.5);

            shuffledOptions.forEach(opcion => {
                quizHTML += `<label><input type="radio" name="question${index}" value="${opcion}"> ${opcion}</label>`;
            });
            quizHTML += `</div></div>`;
        });
        quizHTML += `<button type="submit" id="submit-quiz-btn">Entregar Respuestas</button></form><div id="quiz-results"></div>`;
        quizArea.innerHTML = quizHTML;

        document.getElementById('quiz-form').addEventListener('submit', e => {
            e.preventDefault();
            submitQuiz(title);
        });
    }

    function submitQuiz(title) {
        const data = appData[title];
        const form = document.getElementById('quiz-form');
        let score = 0;
        data.preguntas.forEach((q, index) => {
            const formData = new FormData(form);
            const userAnswer = formData.get(`question${index}`);
            if (userAnswer === q.respuesta) {
                score++;
            }
        });

        const totalQuestions = data.preguntas.length;
        const percentage = (score / totalQuestions) * 100;
        const resultsDiv = document.getElementById('quiz-results');

        chapterStatus[title].score = percentage;

        if (percentage >= 50) {
            chapterStatus[title].completed = true;
            resultsDiv.className = 'success';
            resultsDiv.innerHTML = `¡Felicidades! Has aprobado con un <strong>${percentage.toFixed(0)}%</strong>.<br>Has desbloqueado el siguiente capítulo.`;
            document.getElementById('submit-quiz-btn').style.display = 'none';
            unlockNextChapter();
        } else {
            resultsDiv.className = 'failure';
            resultsDiv.innerHTML = `Lo sentimos, has suspendido con un <strong>${percentage.toFixed(0)}%</strong>.<br>Necesitas al menos un 50% para continuar. Por favor, repasa el contenido y vuelve a intentarlo.`;
        }
        updateProgress();
        updateChapterButtons();
    }

    function unlockNextChapter() {
        const chapters = Object.keys(appData);
        const currentIndex = chapters.indexOf(currentChapter);
        if (currentIndex < chapters.length - 1) {
            const nextChapterTitle = chapters[currentIndex + 1];
            const nextChapterBtn = document.querySelector(`.chapter-btn[data-chapter="${nextChapterTitle}"]`);
            if (nextChapterBtn) {
                nextChapterBtn.disabled = false;
            }
        }
    }

    function updateProgress() {
        const chapters = Object.keys(appData);
        const completedCount = chapters.filter(title => chapterStatus[title].completed).length;
        const totalChapters = chapters.length;
        const progressPercentage = (completedCount / totalChapters) * 100;

        progressBar.style.width = `${progressPercentage}%`;
        progressText.textContent = `Progreso: ${progressPercentage.toFixed(0)}%`;
    }

    function updateChapterButtons() {
        const buttons = document.querySelectorAll('.chapter-btn');
        buttons.forEach(btn => {
            const title = btn.dataset.chapter;
            if (chapterStatus[title].completed) {
                btn.classList.add('completed');
            }
        });
    }

    // --- Color Configurator Logic ---
    const configToggleBtn = document.getElementById('config-toggle-btn');
    const colorConfigurator = document.getElementById('color-configurator');
    const colorPrimaryInput = document.getElementById('color-primary');
    const colorBackgroundInput = document.getElementById('color-background');
    const colorTextInput = document.getElementById('color-text');
    const root = document.documentElement;

    configToggleBtn.addEventListener('click', () => {
        colorConfigurator.classList.toggle('open');
    });

    colorPrimaryInput.addEventListener('input', (e) => {
        root.style.setProperty('--primary-color', e.target.value);
        root.style.setProperty('--hover-color', chroma(e.target.value).darken(0.2).hex());
    });

    colorBackgroundInput.addEventListener('input', (e) => {
        root.style.setProperty('--background-color', e.target.value);
    });

    colorTextInput.addEventListener('input', (e) => {
        root.style.setProperty('--text-color', e.target.value);
    });

    // Chroma.js library for color manipulation (simplified version included here)
    const chroma = (color) => ({
        darken: (amount) => {
            let usePound = false;
            if (color[0] == "#") {
                color = color.slice(1);
                usePound = true;
            }
            let num = parseInt(color, 16);
            let r = Math.floor((num >> 16) * (1 - amount));
            let g = Math.floor(((num >> 8) & 0x00FF) * (1 - amount));
            let b = Math.floor((num & 0x0000FF) * (1 - amount));
            r = Math.max(0, r);
            g = Math.max(0, g);
            b = Math.max(0, b);
            return (usePound ? "#" : "") + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).padStart(6, '0');
        }
    });

    initializeApp();
});
