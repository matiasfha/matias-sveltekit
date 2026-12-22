Si has llegado hasta aquí es porque ya usas Claude Code, Cursor o Copilot todos los días. Le pides algo y escribe código. A veces brillante. A veces con una función que no existe.

¿Por qué pasa eso?

> **Un LLM no piensa como tú. Es un predictor probabilístico de texto: dado lo que tiene enfrente, calcula qué es más probable que venga después.**

Esa es la idea de todo el artículo. Casi todo lo bueno y lo malo de trabajar con agentes sale de ahí. No necesitas matemáticas para entenderlo, pero sí un modelo mental correcto.

Este es el primer artículo de la serie *IA para developers, más allá del chat*. Partimos por la base.

## "IA" es la etiqueta; LLM es lo que hay debajo

"Inteligencia artificial" es un campo de investigación que existe hace décadas. El problema es cómo se usa hoy: en productos y anuncios, "IA" sugiere algo que entiende, razona y decide como una persona. Vende bien. Confunde más.

Lo que usas cuando programas con un agente es un **LLM** (*Large Language Model*). Y "modelo de lenguaje" quiere decir algo muy concreto: un sistema que, dado un texto, calcula la probabilidad de cada posible continuación.

Pongámoslo así: es el autocompletado de tu teléfono, pero entrenado con una cantidad absurda de texto (código incluido) y con etapas extra para que siga instrucciones y converse de forma útil. El mecanismo de fondo no cambia: **continuar texto de la forma más probable.**

No tiene intenciones, no "sabe" si algo es verdad y no recuerda nada fuera de lo que le pasas. Que a veces parezca razonar no cambia cómo funciona por dentro. Y para usarlo bien, eso es lo que importa.

## Tokens: lo que el modelo realmente lee

El modelo no lee letras ni palabras completas. Lee **tokens**: fragmentos de texto que pueden ser una palabra, parte de una palabra, un signo o un espacio.

Suficiente texto, algo de código:

```ts
const usuario = await obtenerUsuario(id);

// El modelo ve algo parecido a esto:
// "const" | " usuario" | " =" | " await" | " obtener" | "Usuario" | "(" | "id" | ");"
// La división exacta depende de cada modelo
```

¿Por qué te debería importar? Por tres razones:

- **Todo se mide en tokens.** Lo que el modelo puede considerar a la vez (la ventana de contexto, tema del próximo artículo) y lo que pagas se cuentan en tokens, no en caracteres ni en archivos.
- **No todo texto cuesta lo mismo.** El inglés suele usar menos tokens que el español, y el código, con sus símbolos e indentación, también puede ocupar bastante.
- **Ve fragmentos, no caracteres.** Por eso a veces falla en tareas que parecen triviales, como contar las letras de una palabra 🤯.

### Cómo se tokeniza

Ok, pero ¿quién decide cómo se corta el texto? El **tokenizador**: un paso previo al modelo que traduce texto a una lista de números y de vuelta. El modelo nunca ve tu texto, solo esos números.

La versión más simple posible está en [microgpt.py](https://karpathy.github.io/2026/02/12/microgpt/), el GPT completo en unas 200 líneas de Python que publicó Andrej Karpathy. Ahí cada carácter único es un token. Llevado a TypeScript se ve así:

```ts
const docs = ["ana", "beto", "carla"];

// El vocabulario: cada carácter único del dataset, ordenado
const chars = [...new Set(docs.join(""))].sort(); // a b c e l n o r t

const encode = (s: string) => [...s].map((c) => chars.indexOf(c));
const decode = (ids: number[]) => ids.map((i) => chars[i]).join("");

encode("ana"); // [0, 5, 0]
decode([0, 5, 0]); // "ana"
```

Funciona, pero es carísimo: cada letra es un token, así que cualquier texto real se vuelve una secuencia enorme.

Los modelos que usas a diario usan **BPE** (*Byte Pair Encoding*). La idea es simple:

1. Parte con caracteres (en realidad, bytes).
2. Busca el par que más se repite en el texto de entrenamiento y lo une en un token nuevo.
3. Repite hasta tener un vocabulario de decenas de miles de fragmentos.

En el ejemplo de [minbpe](https://github.com/karpathy/minbpe), con solo 3 uniones el texto `aaabdaaabac` pasa de 11 caracteres a 5 tokens. A escala real, lo frecuente termina siendo un solo token (` const`, ` return`) y lo raro se parte en varios (`obtener` + `Usuario`).

De ahí sale todo lo anterior: el inglés rinde más porque dominó el entrenamiento, tus nombres en español se parten más y la indentación también cuenta. Si quieres verlo con tus propios ojos, pega un archivo tuyo en un tokenizador público y mira cómo lo corta.

Esos números no son el final del camino: dentro del modelo, cada token se convierte en una lista de números que representa su significado (un *embedding*). Lo vemos con calma más adelante en la serie.

## Cómo predice: un token a la vez

El modelo no genera la respuesta completa de una vez. Revisemos qué hace:

1. Lee todo el texto que tiene enfrente: tus instrucciones, el código que le pasaste, la conversación.
2. Calcula, para cada token posible, qué tan probable es que sea el siguiente.
3. Elige uno.
4. Lo agrega al texto y repite, ahora con ese token incluido.

Así, token por token, se arma una función, una explicación o un plan. No hay un borrador mental previo. La respuesta se construye mientras se escribe.

![El ciclo de un LLM: lee el contexto, calcula la probabilidad de cada token, elige uno y lo agrega al texto. Luego repite.](https://res.cloudinary.com/matiasfha/image/upload/v1797960799/blog/ydawpcca5zpxttb2w9gu.svg)

### Temperatura: cuánto se arriesga al elegir

En el paso 3, el modelo no siempre elige el token más probable. La **temperatura** controla eso:

- **Baja:** casi siempre elige lo más probable. Respuestas predecibles.
- **Alta:** se permite opciones menos probables. Más variedad, más riesgo de desvíos.

En muchas herramientas de programación no controlas este valor. Pero explica algo que seguro has notado: la misma pregunta no siempre da la misma respuesta. Nada fuera de lo esperado 😅.

## Por qué alucina

Esta es la consecuencia más importante. Un predictor optimiza para producir texto **plausible**: algo que se parece a lo que normalmente vendría después. No tiene un mecanismo propio para verificar si eso es **verdadero**.

Imagina que le pides consultar usuarios por email con el cliente de tu base de datos:

```ts
// Lo que el modelo puede escribir, con total seguridad:
const users = await client.users.findManyByEmail(email); // ❌ Esta función no existe

// Lo que la librería realmente ofrece:
const users = await client.users.findMany({ where: { email } }); // ✅
```

No está mintiendo, porque no tiene intención. Está completando un patrón que se ve correcto: vio cientos de funciones con nombres parecidos.

Un caso típico: integras la API REST de un proveedor y le pides al agente que muestre el plan de cada usuario. Con total seguridad, lee `user.subscription.plan` de la respuesta de `GET /users/{id}`. Ese campo no existe: la API devuelve un `plan_id` y el detalle vive en otro endpoint. Como la respuesta viene tipada como `any`, el código compila y el error aparece recién en pantalla, como un `undefined`.

Las alucinaciones aparecen sobre todo cuando:

- le pides detalles que no están en el contexto (versiones específicas, APIs internas de tu empresa, cambios recientes);
- la respuesta correcta y una plausible pero falsa se parecen mucho;
- no tiene forma de comprobar lo que escribe.

## Tool calling: cuando la predicción se conecta con algo real

Si el modelo solo predice texto, ¿cómo puede un agente leer tus archivos o correr tus tests?

Con **tool calling**. La herramienta que usas le describe al modelo qué acciones tiene disponibles. Cuando necesita una, el modelo no la ejecuta: escribe un pedido.

```json
{
  "herramienta": "leer_archivo",
  "argumentos": { "ruta": "src/db/client.ts" }
}
```

Un programa común y corriente recibe ese pedido, lee el archivo y agrega el contenido al contexto. Recién ahí el modelo sigue prediciendo, pero ahora con tu código real enfrente.

Es decir, **el modelo pide y tu herramienta ejecuta**. El pedido también es una predicción, así que puede salir mal: una ruta que no existe, un argumento inventado. La diferencia es que ahora hay un error real que lo contradice, y puede corregir.

Por eso un agente suele ser más confiable que un chat sin herramientas. No dejó de predecir: tiene con qué contrastar lo plausible. En la parte 4 de la serie vemos cómo funciona ese ciclo por dentro.

## Dónde aporta de verdad en tu workflow

Entender que es un predictor no le quita valor. Te dice **dónde usarlo**: rinde mejor cuando la tarea sigue patrones comunes y el resultado se puede verificar rápido.

**Donde más aporta:**

- **Entender código ajeno.** Que te explique un módulo, un flujo o un error de una librería que no conoces. Lo verificas leyendo el código que te señala.
- **Primeros borradores.** Boilerplate, endpoints CRUD, tipos a partir de un JSON, migraciones, configuración. Patrones vistos millones de veces.
- **Tests.** Casos de prueba a partir de una función o de un bug reportado. Los tests mismos verifican el resultado.
- **Refactors mecánicos.** Renombrar, extraer funciones, migrar de una API a otra en muchos archivos, siempre con tests que confirmen que nada se rompió.
- **Transformar formatos.** SQL a consultas de un ORM, una especificación a interfaces de TypeScript, logs a un resumen.
- **Segunda opinión en revisiones.** Que revise un PR buscando casos borde. No reemplaza tu revisión, pero encuentra cosas que se te pasan.
- **Explorar opciones.** Tres formas de resolver algo, con pros y contras, para que decidas tú.

**Donde necesita más cuidado:**

- **Arquitectura sin contexto.** Va a proponer lo más común, no necesariamente lo correcto para tu sistema.
- **Seguridad.** Autenticación, permisos o datos sensibles: siempre con revisión humana.
- **Datos exactos.** Versiones, flags de CLI, nombres de APIs: compruébalos en la documentación.

En mi opinión, todo se resume en una regla: **úsalo donde puedas verificar rápido lo que produce.** Mientras más fácil comprobar el resultado, más tiempo te ahorra.

## Cinco prácticas que salen de este modelo mental

1. **El contexto manda.** Solo puede usar lo que tiene enfrente. Si no le muestras el archivo, el esquema o la convención del proyecto, va a adivinar.
2. **Dale cómo verificar.** Pídele que corra los tests, que lea la documentación del paquete o que compile.
3. **Desconfía de lo específico.** Nombres de funciones, flags y versiones se revisan, sobre todo si no están en tu código.
4. **El tono seguro no es evidencia.** Escribe igual de convencido cuando acierta y cuando no. La revisión sigue siendo tu trabajo.
5. **Respuestas distintas son normales.** Si algo importa, pide que justifique o compara con una segunda ejecución.

## Desafío

La próxima vez que tu agente use una función de una librería que no conoces, no la aceptes de inmediato. Pídele que te muestre dónde está definida, ya sea en `node_modules` o en la documentación. Si no puede, acabas de atrapar una alucinación.

¡Así que a practicar!

## En resumen

- "IA" es una etiqueta amplia; lo que usas es un LLM, un predictor probabilístico de texto.
- Trabaja con tokens y genera la respuesta uno a la vez, según lo más probable dado el contexto.
- Alucina porque optimiza lo plausible, no lo verdadero.
- Con tool calling, el modelo pide acciones y otro programa las ejecuta: así trabaja con resultados reales, no solo con lo plausible.
- Aporta más donde la tarea sigue patrones comunes y el resultado se verifica rápido.

> Tu ventaja como developer no es escribir el prompt perfecto: es darle buen contexto y una forma de comprobar.

En el próximo artículo vemos por qué tu agente "se olvida" de lo que le dijiste hace 20 minutos: **la ventana de contexto**.

---

*¿Te sirvió? Suscríbete al newsletter y recibe el resto de la serie: un artículo nuevo por semana, sin relleno.*
